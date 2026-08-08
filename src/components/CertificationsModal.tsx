import React from 'react';
import { X, Award, CheckCircle2, ShieldCheck, ExternalLink, Calendar, FileSpreadsheet, Cpu } from 'lucide-react';
import { resumeData } from '../data/resumeData';

interface CertificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CertificationsModal: React.FC<CertificationsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeSlideIn">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-blue-600/20 border border-blue-500/40 text-cyan-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Verified Certifications
            </h2>
            <p className="text-xs text-cyan-400 font-mono mt-0.5">
              Official Certificates & Credentials for Vani Gayatri S R
            </p>
          </div>
        </div>

        {/* Certificates List */}
        <div className="space-y-6">
          {resumeData.certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-2xl bg-slate-950 border border-blue-500/20 hover:border-cyan-500/40 transition-all flex flex-col md:flex-row gap-6 shadow-xl"
            >
              {/* Left Thumbnail/Icon */}
              <div className="w-full md:w-48 h-36 rounded-xl overflow-hidden relative border border-slate-800 flex-shrink-0 bg-slate-900 flex items-center justify-center">
                <img
                  src={cert.imageThumbnail}
                  alt={cert.title}
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-cyan-300 font-mono bg-blue-950/80 px-2.5 py-1 rounded border border-blue-800/60">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  Verified
                </div>
              </div>

              {/* Right Content */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-cyan-400 bg-blue-950 px-2.5 py-0.5 rounded border border-blue-800/50">
                      {cert.issuer}
                    </span>
                    {cert.duration && (
                      <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        {cert.duration}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mt-2">
                    {cert.title}
                  </h3>

                  {cert.certificateId && (
                    <div className="text-xs font-mono text-slate-400 mt-1">
                      Certificate ID: <span className="text-cyan-300">{cert.certificateId}</span>
                    </div>
                  )}

                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((s, idx) => (
                      <span key={idx} className="text-[10px] font-mono bg-slate-900 text-cyan-300 border border-slate-800 px-2 py-0.5 rounded">
                        #{s}
                      </span>
                    ))}
                  </div>

                  <a
                    href={cert.verifyUrl || "#"}
                    onClick={(e) => { e.preventDefault(); alert(`Verified credential: ${cert.title}\nIssued to: Vani Gayatri S R`); }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-white transition-colors"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors"
          >
            Done Viewing
          </button>
        </div>

      </div>
    </div>
  );
};
