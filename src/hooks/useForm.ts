import { useState } from 'react';
import { toast } from 'sonner';
import { ValidationError, validateField, FieldError, FieldRule } from '@/utils/validation';
import { FormData, submitForm } from '@/utils/formUtils';

interface UseFormOptions {
  initialData: FormData;
  validationSchema?: Record<string, FieldRule>;
  /** Message for a required field left empty (e.g. "form.errors.productRequired"). */
  requiredMessages?: Record<string, FieldError>;
  /** DOM id prefix of the form's fields, so the first invalid field can receive focus. */
  idPrefix?: string;
  endpoint?: string;
  /** Toast texts, already in the page's language. */
  successMessage: string;
  errorMessage: string;
  /** Shown when some fields are invalid. */
  validationMessage: string;
  onSuccess?: () => void;
  onError?: () => void;
  /** Replaces the default error toast (e.g. to offer a WhatsApp fallback); receives the data that failed to send. */
  errorToast?: (message: string, submitted: Record<string, unknown>) => void;
}

export const useForm = (options: UseFormOptions) => {
  const {
    initialData,
    validationSchema = {},
    requiredMessages = {},
    idPrefix = '',
    endpoint,
    successMessage,
    errorMessage,
    validationMessage,
    onSuccess,
    onError,
    errorToast = (message: string) => toast.error(message)
  } = options;

  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<ValidationError>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate form based on schema
  const validateForm = (): boolean => {
    const newErrors: ValidationError = {};

    Object.entries(validationSchema).forEach(([fieldName, fieldType]) => {
      const value = formData[fieldName] || '';
      const error =
        fieldType === 'required' && !value.trim() && requiredMessages[fieldName]
          ? requiredMessages[fieldName]
          : validateField(value, fieldType);
      if (error) {
        newErrors[fieldName] = error;
      }
    });

    setErrors(newErrors);

    // Move focus to the first invalid field (in schema order) once errors render.
    const firstInvalid = Object.keys(validationSchema).find((key) => newErrors[key]);
    if (firstInvalid && typeof document !== 'undefined') {
      setTimeout(() => document.getElementById(`${idPrefix}${firstInvalid}`)?.focus(), 0);
    }

    return Object.keys(newErrors).length === 0;
  };

  // Handle form field changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle select field changes
  const handleSelectChange = (value: string, fieldName: string) => {
    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
    
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent, customData?: Record<string, unknown>) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error(validationMessage);
      return;
    }

    if (!endpoint) {
      console.warn('No endpoint provided for form submission');
      return;
    }

    setIsSubmitting(true);
    const submissionData = customData || formData;

    try {
      const response = await submitForm({
        endpoint,
        data: submissionData
      });

      if (response.success) {
        toast.success(successMessage);
        setFormData(initialData);
        setErrors({});
        onSuccess?.();
      } else {
        errorToast(errorMessage, submissionData);
        onError?.();
      }
    } catch (error) {
      console.error('Form submission error:', error);
      errorToast(errorMessage, submissionData);
      onError?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData(initialData);
    setErrors({});
  };

  // Update form data
  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSelectChange,
    handleSubmit,
    resetForm,
    updateFormData,
    setFormData,
    setErrors
  };
}; 