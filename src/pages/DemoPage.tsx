import { useState, useCallback, useMemo, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  X,
  Eye,
  Activity,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Info,
  Shield,
  User,
  FileText,
  Download,
  ChevronRight,
  Heart,
  Calendar,
  Hash,
  StickyNote,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ScrollReveal from '@/components/ScrollReveal';
import {
  predictImage,
  generateReport,
  type PredictionResult,
} from '@/services/api';

// ─── Types ────────────────────────────────────────────────────────
interface PatientInfo {
  name: string;
  age: string;
  gender: string;
  notes: string;
}

type Step = 1 | 2 | 3 | 4;

const STEP_LABELS: Record<Step, string> = {
  1: 'Patient Info',
  2: 'Upload Image',
  3: 'AI Results',
  4: 'Download Report',
};

const STEP_ICONS: Record<Step, React.ElementType> = {
  1: User,
  2: Upload,
  3: Eye,
  4: FileText,
};

// ─── Progress Bar ─────────────────────────────────────────────────
function StepProgressBar({ currentStep }: { currentStep: Step }) {
  const steps = [1, 2, 3, 4] as Step[];

  return (
    <div className="w-full mb-10">
      {/* Desktop */}
      <div className="hidden sm:flex items-center justify-between relative">
        {/* Connector line */}
        <div className="absolute top-6 left-0 right-0 h-0.5 bg-white/10 z-0" />
        <motion.div
          className="absolute top-6 left-0 h-0.5 bg-gradient-to-r from-electric-blue to-electric-cyan z-0"
          initial={{ width: '0%' }}
          animate={{ width: `${((currentStep - 1) / 3) * 100}%` }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />

        {steps.map((step) => {
          const Icon = STEP_ICONS[step];
          const isActive = step === currentStep;
          const isComplete = step < currentStep;

          return (
            <div key={step} className="relative z-10 flex flex-col items-center gap-2">
              <motion.div
                animate={{
                  scale: isActive ? 1.15 : 1,
                  boxShadow: isActive
                    ? '0 0 25px rgba(0, 195, 255, 0.5), 0 0 50px rgba(0, 195, 255, 0.2)'
                    : '0 0 0px transparent',
                }}
                transition={{ duration: 0.3 }}
                className={`
                  w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300
                  ${isComplete
                    ? 'bg-electric-blue text-navy-900'
                    : isActive
                      ? 'bg-electric-blue/20 border-2 border-electric-blue text-electric-blue'
                      : 'bg-white/5 border border-white/20 text-white/40'
                  }
                `}
              >
                {isComplete ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </motion.div>
              <span
                className={`text-xs font-medium transition-colors duration-300 ${
                  isActive ? 'text-electric-blue' : isComplete ? 'text-white/80' : 'text-white/40'
                }`}
              >
                {STEP_LABELS[step]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-white/60">Step {currentStep} of 4</span>
          <span className="text-sm font-medium text-electric-blue">
            {STEP_LABELS[currentStep]}
          </span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-electric-blue to-electric-cyan rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${(currentStep / 4) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Step 1: Patient Form ─────────────────────────────────────────
function PatientForm({
  patient,
  onChange,
  onSubmit,
}: {
  patient: PatientInfo;
  onChange: (p: PatientInfo) => void;
  onSubmit: () => void;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!patient.name.trim()) errs.name = 'Patient name is required';
    if (!patient.age.trim()) errs.age = 'Age is required';
    else if (isNaN(Number(patient.age)) || Number(patient.age) <= 0 || Number(patient.age) > 150)
      errs.age = 'Enter a valid age (1-150)';
    if (!patient.gender) errs.gender = 'Please select a gender';
    return errs;
  };

  const isValid = useMemo(() => {
    return (
      patient.name.trim() !== '' &&
      patient.age.trim() !== '' &&
      !isNaN(Number(patient.age)) &&
      Number(patient.age) > 0 &&
      Number(patient.age) <= 150 &&
      patient.gender !== ''
    );
  }, [patient]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setTouched({ name: true, age: true, gender: true });
      return;
    }
    setErrors({});
    onSubmit();
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validate();
    setErrors(errs);
  };

  const fieldClass = (field: string) =>
    `glass-input w-full ${touched[field] && errors[field] ? 'border-red-500/50 ring-1 ring-red-500/30' : ''}`;

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="glass-strong rounded-2xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-electric-blue/20 flex items-center justify-center">
          <User className="w-5 h-5 text-electric-blue" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Patient Information</h3>
          <p className="text-white/50 text-sm">Fill in the patient details to continue</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name */}
        <div className="sm:col-span-2">
          <label className="flex items-center gap-1.5 text-sm font-medium text-white/70 mb-2">
            <User className="w-3.5 h-3.5" />
            Patient Name <span className="text-red-400">*</span>
          </label>
          <input
            id="patient-name"
            type="text"
            placeholder="e.g. John Doe"
            value={patient.name}
            onChange={(e) => onChange({ ...patient, name: e.target.value })}
            onBlur={() => handleBlur('name')}
            className={fieldClass('name')}
          />
          {touched.name && errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
            >
              <AlertCircle className="w-3 h-3" />
              {errors.name}
            </motion.p>
          )}
        </div>

        {/* Age */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-medium text-white/70 mb-2">
            <Calendar className="w-3.5 h-3.5" />
            Age <span className="text-red-400">*</span>
          </label>
          <input
            id="patient-age"
            type="number"
            min="1"
            max="150"
            placeholder="e.g. 45"
            value={patient.age}
            onChange={(e) => onChange({ ...patient, age: e.target.value })}
            onBlur={() => handleBlur('age')}
            className={fieldClass('age')}
          />
          {touched.age && errors.age && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
            >
              <AlertCircle className="w-3 h-3" />
              {errors.age}
            </motion.p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-medium text-white/70 mb-2">
            <Heart className="w-3.5 h-3.5" />
            Gender <span className="text-red-400">*</span>
          </label>
          <select
            id="patient-gender"
            value={patient.gender}
            onChange={(e) => onChange({ ...patient, gender: e.target.value })}
            onBlur={() => handleBlur('gender')}
            className={`${fieldClass('gender')} appearance-none cursor-pointer`}
          >
            <option value="" className="bg-navy-800 text-white/40">
              Select gender
            </option>
            <option value="Male" className="bg-navy-800">Male</option>
            <option value="Female" className="bg-navy-800">Female</option>
            <option value="Other" className="bg-navy-800">Other</option>
          </select>
          {touched.gender && errors.gender && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
            >
              <AlertCircle className="w-3 h-3" />
              {errors.gender}
            </motion.p>
          )}
        </div>

        {/* Notes */}
        <div className="sm:col-span-2">
          <label className="flex items-center gap-1.5 text-sm font-medium text-white/70 mb-2">
            <StickyNote className="w-3.5 h-3.5" />
            ID / Notes <span className="text-white/30 text-xs font-normal">(optional)</span>
          </label>
          <textarea
            id="patient-notes"
            placeholder="Patient ID, medical history, referral notes..."
            value={patient.notes}
            onChange={(e) => onChange({ ...patient, notes: e.target.value })}
            rows={3}
            className="glass-input w-full resize-none"
          />
        </div>
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          disabled={!isValid}
          className={`w-full sm:w-auto py-6 px-8 font-semibold text-base transition-all duration-300 ${
            isValid
              ? 'btn-glow bg-electric-blue hover:bg-electric-blue/80 text-navy-900'
              : 'bg-white/10 text-white/30 cursor-not-allowed'
          }`}
        >
          Continue
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </motion.form>
  );
}

// ─── Step 2: Upload Section ───────────────────────────────────────
function UploadSection({
  onFileSelect,
  isUploading,
}: {
  onFileSelect: (file: File) => void;
  isUploading: boolean;
}) {
  const [isDragActive, setIsDragActive] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragAccept } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
    maxFiles: 1,
    disabled: isUploading,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer
          transition-all duration-300 overflow-hidden
          ${
            isDragAccept || isDragActive
              ? 'border-electric-blue bg-electric-blue/10 shadow-glow-lg'
              : 'border-white/20 hover:border-white/40 hover:bg-white/5'
          }
          ${isUploading ? 'pointer-events-none opacity-50' : ''}
        `}
      >
        <input {...getInputProps()} />

        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-glow opacity-0 hover:opacity-100 transition-opacity duration-300" />

        <div className="relative z-10">
          <motion.div
            animate={isDragAccept ? { scale: 1.1 } : { scale: 1 }}
            className="w-20 h-20 rounded-2xl bg-electric-blue/20 flex items-center justify-center mx-auto mb-6"
          >
            <Upload className="w-10 h-10 text-electric-blue" />
          </motion.div>

          <h3 className="text-xl font-semibold mb-2">
            {isDragAccept ? 'Drop your image here' : 'Upload Fundus Image'}
          </h3>
          <p className="text-white/60 mb-4">Drag and drop or click to select a file</p>
          <div className="flex items-center justify-center gap-2 text-sm text-white/40">
            <span className="px-2 py-1 rounded bg-white/5">JPG</span>
            <span className="px-2 py-1 rounded bg-white/5">JPEG</span>
            <span className="px-2 py-1 rounded bg-white/5">PNG</span>
            <span className="px-2 py-1 rounded bg-white/5">WEBP</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Image Preview ────────────────────────────────────────────────
function ImagePreview({ file, onClear }: { file: File; onClear: () => void }) {
  const [preview, setPreview] = useState<string>('');

  useEffect(() => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    return () => reader.abort();
  }, [file]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative rounded-2xl overflow-hidden glass"
    >
      <button
        onClick={onClear}
        className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>

      {preview && (
        <img src={preview} alt="Preview" className="w-full max-h-96 object-contain" />
      )}

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <p className="text-sm text-white/80 truncate">{file.name}</p>
        <p className="text-xs text-white/50">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
      </div>
    </motion.div>
  );
}

// ─── Loading State ────────────────────────────────────────────────
function LoadingState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="glass-strong rounded-2xl p-12 text-center"
    >
      <div className="relative w-24 h-24 mx-auto mb-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0"
        >
          <Loader2 className="w-24 h-24 text-electric-blue/30" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-4"
        >
          <Loader2 className="w-16 h-16 text-electric-blue/50" />
        </motion.div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Eye className="w-8 h-8 text-electric-blue" />
        </div>
      </div>

      <h3 className="text-xl font-semibold mb-2">Analyzing Retinal Structures...</h3>
      <p className="text-white/60 mb-6">
        Our AI is examining the image for potential abnormalities
      </p>

      <div className="max-w-md mx-auto">
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="h-full w-1/3 bg-gradient-to-r from-transparent via-electric-blue to-transparent"
          />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Step 3: Result Card ──────────────────────────────────────────
function ResultCard({
  result,
  patient,
}: {
  result: PredictionResult;
  patient: PatientInfo;
}) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-400';
    if (confidence >= 60) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const isNormal = result.prediction.toLowerCase().includes('normal');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="glass-strong rounded-2xl overflow-hidden"
    >
      {/* Status ribbon */}
      <div
        className={`px-4 py-2 text-xs font-bold tracking-wider text-center ${
          isNormal
            ? 'bg-green-500/20 text-green-400 border-b border-green-500/30'
            : 'bg-yellow-500/20 text-yellow-400 border-b border-yellow-500/30'
        }`}
      >
        {isNormal ? '✓ NORMAL — No significant abnormalities detected' : '⚠ AT RISK — Further evaluation recommended'}
      </div>

      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center">
              {isNormal ? (
                <CheckCircle2 className="w-8 h-8 text-green-400" />
              ) : (
                <AlertCircle className="w-8 h-8 text-yellow-400" />
              )}
            </div>
            <div>
              <p className="text-white/60 text-sm mb-1">Prediction</p>
              <h3 className="text-2xl font-bold">{result.prediction}</h3>
            </div>
          </div>

          {/* Confidence Ring */}
          <div className="relative w-20 h-20">
            <svg className="w-full h-full -rotate-90">
              <defs>
                <linearGradient id="confidenceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00c3ff" />
                  <stop offset="100%" stopColor="#00ffff" />
                </linearGradient>
              </defs>
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="url(#confidenceGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ strokeDasharray: '0 201' }}
                animate={{
                  strokeDasharray: `${(result.confidence / 100) * 201} 201`,
                }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-lg font-bold ${getConfidenceColor(result.confidence)}`}>
                {result.confidence.toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Patient summary strip */}
      <div className="px-6 py-3 bg-white/[0.03] border-b border-white/10 flex flex-wrap gap-x-6 gap-y-1 text-sm text-white/50">
        <span>
          <Hash className="w-3.5 h-3.5 inline mr-1" />
          {patient.name}
        </span>
        <span>Age: {patient.age}</span>
        <span>{patient.gender}</span>
        <span>
          <Calendar className="w-3.5 h-3.5 inline mr-1" />
          {new Date().toLocaleDateString()}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Description */}
        <div>
          <h4 className="text-sm font-medium text-white/60 mb-2 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Description
          </h4>
          <p className="text-white/80">{result.description}</p>
        </div>

        {/* Features */}
        <div>
          <h4 className="text-sm font-medium text-white/60 mb-2 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Typical Indicators
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.features.map((feature, index) => (
              <motion.span
                key={feature}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="px-3 py-1.5 rounded-lg bg-electric-blue/10 text-electric-blue text-sm"
              >
                {feature}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Recommendation */}
        <div className="p-4 rounded-xl bg-electric-blue/5 border border-electric-blue/20">
          <h4 className="text-sm font-medium text-electric-blue mb-2">Recommendation</h4>
          <p className="text-white/80">{result.recommendation}</p>
        </div>

        {/* Heatmap Section */}
        {result.image?.heatmap && (
          <div>
            <h4 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Grad-CAM Heatmap Analysis
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {result.image.original && (
                <div className="rounded-xl overflow-hidden glass">
                  <img
                    src={result.image.original}
                    alt="Original fundus"
                    className="w-full h-48 object-contain bg-black/30"
                  />
                  <p className="text-center text-xs text-white/50 py-2">Original Fundus</p>
                </div>
              )}
              <div className="rounded-xl overflow-hidden glass">
                <img
                  src={result.image.heatmap}
                  alt="Grad-CAM heatmap"
                  className="w-full h-48 object-contain bg-black/30"
                />
                <p className="text-center text-xs text-white/50 py-2">Grad-CAM Heatmap</p>
              </div>
            </div>
            <p className="text-xs text-white/40 mt-3">
              Warm regions (red) indicate areas that most influenced the AI's prediction.
              Cool regions (blue) had minimal impact on the diagnosis.
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="flex items-start gap-2 p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
          <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-yellow-500/80">{result.disclaimer}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Step 4: Report Download ──────────────────────────────────────
function ReportSection({
  patient,
  result,
  selectedFile,
}: {
  patient: PatientInfo;
  result: PredictionResult;
  selectedFile: File;
}) {
  const [generating, setGenerating] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  const handleDownloadPDF = async () => {
    setGenerating(true);
    setReportError(null);

    try {
      const blob = await generateReport({
        file: selectedFile,
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        prediction: result.prediction,
        confidence: result.confidence,
        description: result.description,
        features: result.features,
        recommendation: result.recommendation,
        heatmap_b64: result.image?.heatmap ?? undefined,
        original_b64: result.image?.original ?? undefined,
        report_id: result.report_id ?? undefined,
      });

      // Trigger browser download
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const pdfDate = new Date().toISOString().split('T')[0];
      const safeName = patient.name
        ? patient.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')
        : 'Patient';
      a.href = url;
      a.download = `${safeName}_Retinal_Report_${pdfDate}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('PDF generation failed:', err);
      setReportError(err instanceof Error ? err.message : 'Failed to generate PDF. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Summary card */}
      <div className="glass-strong rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Analysis Complete</h3>
            <p className="text-white/50 text-sm">Your report is ready for download</p>
          </div>
        </div>

        {/* Quick result summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="glass rounded-xl p-4 text-center">
            <p className="text-white/50 text-xs mb-1">Patient</p>
            <p className="font-semibold truncate">{patient.name}</p>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <p className="text-white/50 text-xs mb-1">Prediction</p>
            <p className="font-semibold text-electric-blue">{result.prediction}</p>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <p className="text-white/50 text-xs mb-1">Confidence</p>
            <p className="font-semibold text-green-400">{result.confidence.toFixed(1)}%</p>
          </div>
        </div>

        {/* PDF content preview */}
        <div className="glass rounded-xl p-4 mb-6 space-y-2">
          <h4 className="text-sm font-medium text-white/60 mb-3">Report includes:</h4>
          {[
            'Patient demographic details',
            'Uploaded fundus image',
            'Grad-CAM heatmap visualization',
            'AI prediction & confidence score',
            'Detailed explanation & indicators',
            'Clinical recommendations',
            'Medical disclaimer',
          ].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="flex items-center gap-2 text-sm text-white/70"
            >
              <ChevronRight className="w-3.5 h-3.5 text-electric-blue flex-shrink-0" />
              {item}
            </motion.div>
          ))}
        </div>

        {/* Error */}
        {reportError && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm mb-4 flex items-center gap-2"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {reportError}
          </motion.div>
        )}

        <Button
          onClick={handleDownloadPDF}
          disabled={generating}
          className="w-full sm:w-auto btn-glow bg-electric-blue hover:bg-electric-blue/80 text-navy-900 font-semibold py-6 px-8 text-base"
        >
          {generating ? (
            <>
              <Loader2 className="mr-2 w-5 h-5 animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>
              <Download className="mr-2 w-5 h-5" />
              Download PDF Report
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Main Demo Page ───────────────────────────────────────────────
export default function DemoPage() {
  const [currentStep, setCurrentStep] = useState<Step>(1);

  const [patient, setPatient] = useState<PatientInfo>({
    name: '',
    age: '',
    gender: '',
    notes: '',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Read image as data URL for preview
  useEffect(() => {
    if (!selectedFile) {
      setImageDataUrl('');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setImageDataUrl(reader.result as string);
    reader.readAsDataURL(selectedFile);
    return () => reader.abort();
  }, [selectedFile]);

  // ── Handlers ──
  const handlePatientSubmit = () => setCurrentStep(2);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const data = await predictImage(
        selectedFile,
        patient.name,
        patient.age,
        patient.gender
      );

      if (data.error) {
        setError(data.error);
        setResult(null);
        return;
      }

      setResult(data);
      setCurrentStep(3);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGoToReport = () => setCurrentStep(4);

  const handleReset = () => {
    setCurrentStep(1);
    setPatient({ name: '', age: '', gender: '', notes: '' });
    setSelectedFile(null);
    setImageDataUrl('');
    setResult(null);
    setError(null);
  };

  const handleBack = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
    } else if (currentStep === 3) {
      setCurrentStep(2);
    } else if (currentStep === 4) {
      setCurrentStep(3);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-24 pb-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/60 hover:text-electric-blue transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Retinal A-eye <span className="text-gradient">AI Demo</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Upload a retinal fundus image and our AI will analyze it for potential retinal
              diseases.
            </p>
          </div>
        </ScrollReveal>

        {/* Progress */}
        <StepProgressBar currentStep={currentStep} />

        {/* Step back button (when not on step 1) */}
        {currentStep > 1 && (
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={handleBack}
            className="flex items-center gap-1.5 text-sm text-white/50 hover:text-electric-blue transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to {STEP_LABELS[(currentStep - 1) as Step]}
          </motion.button>
        )}

        {/* ═══ Step Content ═══ */}
        <AnimatePresence mode="wait">
          {/* ── Step 1: Patient Info ── */}
          {currentStep === 1 && (
            <PatientForm
              key="step-1"
              patient={patient}
              onChange={setPatient}
              onSubmit={handlePatientSubmit}
            />
          )}

          {/* ── Step 2: Upload & Analyze ── */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {!selectedFile ? (
                <UploadSection onFileSelect={handleFileSelect} isUploading={isAnalyzing} />
              ) : (
                <>
                  <ImagePreview file={selectedFile} onClear={handleClearFile} />

                  {!isAnalyzing && !result && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4"
                    >
                      <Button
                        onClick={handleAnalyze}
                        className="flex-1 btn-glow bg-electric-blue hover:bg-electric-blue/80 text-navy-900 font-semibold py-6"
                      >
                        <Eye className="mr-2 w-5 h-5" />
                        Analyze Image
                      </Button>
                      <Button
                        onClick={handleClearFile}
                        variant="outline"
                        className="border-white/20 hover:bg-white/10"
                      >
                        <RefreshCw className="w-5 h-5" />
                      </Button>
                    </motion.div>
                  )}
                </>
              )}

              {/* Loading */}
              <AnimatePresence>
                {isAnalyzing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <LoadingState />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400"
                  >
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      <span>{error}</span>
                    </div>
                    <p className="text-sm mt-2 text-red-400/70">
                      Please upload a valid retinal fundus image.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── Step 3: Results ── */}
          {currentStep === 3 && result && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Show the preview alongside result */}
              {selectedFile && (
                <div className="glass rounded-2xl overflow-hidden max-h-60">
                  {imageDataUrl && (
                    <img
                      src={imageDataUrl}
                      alt="Uploaded fundus"
                      className="w-full max-h-60 object-contain"
                    />
                  )}
                </div>
              )}

              <ResultCard result={result} patient={patient} />

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button
                  onClick={handleGoToReport}
                  className="flex-1 btn-glow bg-electric-blue hover:bg-electric-blue/80 text-navy-900 font-semibold py-6"
                >
                  <FileText className="mr-2 w-5 h-5" />
                  Generate Report
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-electric-blue/50 text-electric-blue hover:bg-electric-blue/10 py-6"
                >
                  <RefreshCw className="mr-2 w-4 h-4" />
                  Start Over
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* ── Step 4: Report Download ── */}
          {currentStep === 4 && result && selectedFile && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <ReportSection
                patient={patient}
                result={result}
                selectedFile={selectedFile}
              />

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-electric-blue/50 text-electric-blue hover:bg-electric-blue/10"
                >
                  <RefreshCw className="mr-2 w-4 h-4" />
                  Analyze Another Image
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info Cards — only on Step 1 */}
        {currentStep === 1 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: Eye,
                title: 'High Accuracy',
                desc: 'Trained on thousands of verified medical images',
              },
              {
                icon: Activity,
                title: 'Instant Results',
                desc: 'Get AI analysis in seconds',
              },
              {
                icon: Shield,
                title: 'Privacy First',
                desc: 'Your images are processed securely',
              },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={0.2 + index * 0.1}>
                <div className="glass rounded-xl p-4 text-center">
                  <item.icon className="w-6 h-6 text-electric-blue mx-auto mb-2" />
                  <h4 className="font-medium mb-1">{item.title}</h4>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
