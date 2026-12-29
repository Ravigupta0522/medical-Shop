import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  Lock,
  RotateCcw,
  SearchCheck,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import PageLayout from '../../components/layout/PageLayout';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import FormField from '../../components/forms/FormField';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB configurable limit
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'application/pdf',
]);
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.pdf'];

const WORKFLOW_STATES = [
  { id: 'pending', label: 'Pending Review', tag: 'Default', icon: Clock },
  { id: 'in-review', label: 'In Validation', icon: SearchCheck },
  { id: 'approved', label: 'Approved', icon: CheckCircle2 },
  { id: 'rejected', label: 'Rejected', icon: XCircle },
  { id: 'reupload', label: 'Request New Prescription', icon: RotateCcw },
];

const INITIAL_FORM = {
  customerName: '',
  mobile: '',
  email: '',
  orderReference: '',
  notes: '',
  consentAccepted: false,
};

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validatePrescriptionFile(file) {
  if (!file) {
    return 'Please attach a prescription file (JPG, PNG, or PDF).';
  }
  const lowerName = (file.name || '').toLowerCase();
  const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = ALLOWED_MIME_TYPES.has(file.type);

  if (!hasValidMime && !hasValidExt) {
    return 'Unsupported file format. Only JPG, PNG, and PDF files are accepted.';
  }
  if (file.size <= 0) {
    return 'The selected file appears to be empty.';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'File exceeds the 5 MB size limit. Please upload a smaller file.';
  }
  return '';
}

function validateFormValues(values, selectedFile) {
  const errors = {};

  if (!selectedFile) {
    errors.file = 'Please attach a prescription file (JPG, PNG, or PDF).';
  }
  if (!values.customerName.trim() || values.customerName.trim().length < 2) {
    errors.customerName = 'Please enter the patient or customer name.';
  }

  const normalizedMobile = values.mobile.replace(/[\s-]/g, '');
  if (!/^(?:\+91)?[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile =
      'Enter a valid 10-digit mobile number (with optional +91).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.consentAccepted) {
    errors.consentAccepted =
      'Please confirm consent for private pharmacist review before submitting.';
  }

  return errors;
}

export default function PrescriptionSubmissionPage() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const attachFile = (file) => {
    const fileError = validatePrescriptionFile(file);
    if (fileError) {
      setFormErrors((prev) => ({ ...prev, file: fileError }));
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const isImage = file.type === 'image/jpeg' || file.type === 'image/png';
    setPreviewUrl(isImage ? URL.createObjectURL(file) : '');
    setSelectedFile({
      name: file.name,
      size: file.size,
      type: file.type || 'application/pdf',
      isDemoSample: false,
    });
    setFormErrors((prev) => {
      const next = { ...prev };
      delete next.file;
      return next;
    });
  };

  const handleLoadDemoSample = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl('');
    }
    setSelectedFile({
      name: 'demo-prescription-sample.pdf',
      size: 245 * 1024,
      type: 'application/pdf',
      isDemoSample: true,
    });
    setFormErrors((prev) => {
      const next = { ...prev };
      delete next.file;
      return next;
    });
  };

  const handleRemoveFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl('');
    }
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFieldChange = (field) => (event) => {
    const value =
      event.target.type === 'checkbox'
        ? event.target.checked
        : event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleFileInputChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      attachFile(file);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      attachFile(file);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateFormValues(formValues, selectedFile);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const firstKey = Object.keys(errors)[0];
      const target = document.getElementById(
        firstKey === 'file' ? 'rx-choose-file-btn' : firstKey
      );
      if (target) target.focus();
      return;
    }

    setSubmittedPreview({
      reference: `DEMO-RX-${Date.now().toString().slice(-6)}`,
      status: 'Pending Review',
      fileName: selectedFile.name,
      fileSize: formatFileSize(selectedFile.size),
      mimeType: selectedFile.type,
      customerName: formValues.customerName.trim(),
      orderReference: formValues.orderReference.trim() || 'Not linked yet',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetSubmission = () => {
    handleRemoveFile();
    setFormValues(INITIAL_FORM);
    setFormErrors({});
    setSubmittedPreview(null);
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-container px-4 pt-5 sm:px-6 lg:px-10 xl:px-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Upload Your Prescription' },
          ]}
        />

        {/* Header Row */}
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary-dark">
              Private Access • Authorized Pharmacy Review
            </span>

            <h1 className="mt-2.5 text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
              Upload Your Prescription
            </h1>

            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-muted sm:text-[14px]">
              Submit a valid prescription for review by our licensed pharmacy
              staff. Prescriptions are stored privately and never approved or
              dispensed automatically.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-[13px] font-semibold text-ink shadow-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Browse Catalog</span>
          </Link>
        </div>

        {submittedPreview ? (
          <div className="mx-auto mt-6 mb-14 max-w-2xl rounded-hero border border-border bg-surface p-6 shadow-card sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-dark">
              <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo Prescription Submission Preview</span>
            </div>

            <h2 className="mt-4 text-[24px] font-bold tracking-tight text-ink sm:text-[28px]">
              Queued for Pharmacist Review
            </h2>

            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              This frontend preview validates document constraints and records an
              audit state of <span className="font-semibold text-warning">Pending Review</span>.
              In production, files upload privately to the protected backend
              endpoint for authorized pharmacist inspection.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-3 rounded-card border border-border bg-background/70 p-4 text-[13px] sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Submission Reference
                </dt>
                <dd className="mt-0.5 font-bold text-ink">
                  {submittedPreview.reference}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Review Status
                </dt>
                <dd className="mt-0.5 font-semibold text-warning">
                  {submittedPreview.status}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Document
                </dt>
                <dd className="mt-0.5 truncate font-medium text-ink">
                  {submittedPreview.fileName} ({submittedPreview.fileSize})
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Linked Order Reference
                </dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {submittedPreview.orderReference}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleResetSubmission}
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Submit Another Prescription
              </button>
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-accent"
              >
                Browse Demo Catalog
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 grid grid-cols-1 items-start gap-6 pb-14 lg:grid-cols-12"
          >
            {/* Left Main Form Column */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              {/* 1. Prescription Document */}
              <section
                aria-labelledby="rx-doc-heading"
                className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <h2
                      id="rx-doc-heading"
                      className="text-[16px] font-semibold text-ink"
                    >
                      1. Prescription Document
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-muted">
                      Accepted formats: JPG, PNG, PDF • Maximum file size: 5 MB
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleLoadDemoSample}
                    className="rounded-full border border-border bg-background px-3.5 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Load Demo Sample
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={handleFileInputChange}
                  className="sr-only"
                  aria-label="Choose prescription document file"
                />

                {selectedFile ? (
                  <div className="mt-5 flex flex-col gap-4 rounded-hero border border-primary/35 bg-accent/35 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-4">
                      {previewUrl ? (
                        <img
                          src={previewUrl}
                          alt="Uploaded prescription document preview"
                          className="h-16 w-16 shrink-0 rounded-xl border border-border bg-surface object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                          <FileText className="h-7 w-7" aria-hidden="true" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-[14px] font-semibold text-ink">
                            {selectedFile.name}
                          </p>
                          {selectedFile.isDemoSample ? (
                            <span className="rounded-full bg-surface px-2.5 py-0.5 text-[10.5px] font-semibold text-primary-dark border border-border">
                              Demo Sample
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-[12px] text-muted">
                          {formatFileSize(selectedFile.size)} • {selectedFile.type}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <button
                        id="rx-choose-file-btn"
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:bg-accent"
                      >
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        aria-label="Remove attached prescription file"
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] font-semibold text-danger transition-colors hover:bg-danger/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onDragOver={(event) => {
                      event.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`mt-5 rounded-hero border-2 border-dashed px-5 py-9 text-center transition-colors sm:py-11 ${
                      isDragging
                        ? 'border-primary bg-accent/50'
                        : formErrors.file
                        ? 'border-danger/60 bg-danger/5'
                        : 'border-border bg-background/60'
                    }`}
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-primary shadow-sm">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <p className="mt-4 text-[14.5px] font-semibold text-ink">
                      Drag and drop your prescription here
                    </p>
                    <p className="mt-1 text-[12.5px] text-muted">
                      Ensure doctor&apos;s signature, patient name, and date are
                      clearly visible.
                    </p>

                    <button
                      id="rx-choose-file-btn"
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      <Upload className="h-4 w-4" aria-hidden="true" />
                      <span>Choose Files</span>
                    </button>
                  </div>
                )}

                {formErrors.file ? (
                  <p role="alert" className="mt-2.5 text-[12px] font-medium text-danger">
                    {formErrors.file}
                  </p>
                ) : null}
              </section>

              {/* 2. Patient & Contact Details */}
              <section
                aria-labelledby="rx-contact-heading"
                className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6"
              >
                <div className="border-b border-border pb-4">
                  <h2
                    id="rx-contact-heading"
                    className="text-[16px] font-semibold text-ink"
                  >
                    2. Patient &amp; Contact Details
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-muted">
                    Required for pharmacist verification and status updates.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="customerName"
                    label="Customer Name"
                    required
                    value={formValues.customerName}
                    onChange={handleFieldChange('customerName')}
                    placeholder="e.g. Priya Nair"
                    autoComplete="name"
                    error={formErrors.customerName}
                  />

                  <FormField
                    id="mobile"
                    label="Mobile Number"
                    type="tel"
                    inputMode="tel"
                    required
                    value={formValues.mobile}
                    onChange={handleFieldChange('mobile')}
                    placeholder="e.g. 9876543210"
                    autoComplete="tel"
                    error={formErrors.mobile}
                  />

                  <FormField
                    id="email"
                    label="Email Address"
                    type="email"
                    required
                    value={formValues.email}
                    onChange={handleFieldChange('email')}
                    placeholder="e.g. priya.nair@example.com"
                    autoComplete="email"
                    error={formErrors.email}
                  />

                  <FormField
                    id="orderReference"
                    label="Order Reference (Optional)"
                    value={formValues.orderReference}
                    onChange={handleFieldChange('orderReference')}
                    placeholder="e.g. MC-ORD-2026-0021"
                  />

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="notes"
                      className="block text-[12.5px] font-semibold text-ink"
                    >
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formValues.notes}
                      onChange={handleFieldChange('notes')}
                      placeholder="Allergies, preferred pickup time, or clarification for the pharmacist..."
                      className="mt-1.5 w-full rounded-2xl border border-border bg-background/60 px-4 py-3 text-[13.5px] text-ink placeholder:text-muted/75 transition-colors focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/15"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="consentAccepted"
                      className={`flex cursor-pointer items-start gap-3 rounded-card border p-4 transition-colors ${
                        formErrors.consentAccepted
                          ? 'border-danger bg-danger/5'
                          : formValues.consentAccepted
                          ? 'border-primary/40 bg-accent/45'
                          : 'border-border bg-background/60 hover:border-primary/35'
                      }`}
                    >
                      <input
                        id="consentAccepted"
                        type="checkbox"
                        checked={formValues.consentAccepted}
                        onChange={handleFieldChange('consentAccepted')}
                        aria-invalid={Boolean(formErrors.consentAccepted)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded accent-primary"
                      />
                      <span className="text-[12.5px] leading-relaxed text-ink/90">
                        I consent to MediCare securely storing this prescription
                        for review by authorized pharmacy staff only. I understand
                        that prescriptions are not publicly exposed, not
                        automatically approved, and require valid pharmacist
                        verification before any dispensing.
                      </span>
                    </label>

                    {formErrors.consentAccepted ? (
                      <p role="alert" className="mt-1.5 pl-1 text-[11.5px] font-medium text-danger">
                        {formErrors.consentAccepted}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <span>Submit Prescription</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </section>
            </div>

            {/* Right Sidebar: Verification Workflow & Security Controls */}
            <aside className="flex flex-col gap-5 lg:col-span-4">
              <div className="rounded-hero border border-border bg-surface p-5 shadow-card sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[16px] font-semibold text-ink">
                    Verification Workflow
                  </h2>
                  <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    Audit States
                  </span>
                </div>

                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Every uploaded prescription follows a strict 5-state clinical
                  review lifecycle.
                </p>

                <ul className="mt-4 space-y-2.5">
                  {WORKFLOW_STATES.map((stage) => {
                    const Icon = stage.icon;
                    const isDefault = stage.id === 'pending';
                    return (
                      <li
                        key={stage.id}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-[13px] ${
                          isDefault
                            ? 'border-primary bg-accent/55 font-semibold text-primary-dark'
                            : 'border-border bg-background/50 font-medium text-muted'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isDefault ? 'text-primary' : 'text-muted'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{stage.label}</span>
                        </span>
                        {stage.tag ? (
                          <span className="text-[11px] font-semibold text-primary">
                            {stage.tag}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-hero border border-primary/15 bg-accent/55 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                  <Lock className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Secure Access Controls</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Uploaded files are transmitted over an authorized private
                  endpoint, never indexed publicly, and accessible strictly to
                  licensed MediCare pharmacists.
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </PageLayout>
  );
}
