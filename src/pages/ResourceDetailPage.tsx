import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { sampleResources } from '../data/mockData';
import { ArrowLeft, Download, FileText, Check, BookOpen, Calendar, HardDrive } from 'lucide-react';

export const ResourceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const resource = sampleResources.find((r) => r.id === id);

  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);

  if (!resource) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-28 text-center flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold text-dark-green font-display">Resource Not Found</h1>
        <p className="text-body-grey">The requested academic document could not be found.</p>
        <Link to="/publication/library" className="px-5 py-2.5 bg-primary text-on-primary rounded-lg text-sm font-bold">
          Back to Library
        </Link>
      </div>
    );
  }

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setIsDownloaded(true);
    }, 1200);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-4 items-start">
          <Link
            to="/publication/library"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-on-dark-green-muted hover:text-white mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Library</span>
          </Link>
          <div className="flex items-center gap-2 text-xs text-on-dark-green-muted">
            <span className="px-3 py-1 bg-primary/30 rounded-full border border-outline/30 font-semibold">
              {resource.category}
            </span>
            <span>·</span>
            <span>{resource.yearOfStudy}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white leading-tight">
            {resource.title}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-4xl mx-auto px-6 w-full flex flex-col gap-10">
        <div className="bg-mint/40 border border-outline rounded-2xl p-8 shadow-sm flex flex-col gap-6">
          <h3 className="text-lg font-bold text-dark-green font-display">Document Overview</h3>
          <p className="text-body-grey font-body leading-relaxed">
            {resource.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-outline/60">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-body-grey font-semibold">File Format</span>
              <span className="text-sm font-bold text-dark-green flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-primary" />
                <span>{resource.fileType}</span>
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-body-grey font-semibold">File Size</span>
              <span className="text-sm font-bold text-dark-green flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 text-primary" />
                <span>{resource.fileSize}</span>
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-body-grey font-semibold">Uploaded Date</span>
              <span className="text-sm font-bold text-dark-green flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{resource.uploadedAt}</span>
              </span>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-outline/60">
            <span className="text-sm text-body-grey">
              Total Downloads: <strong className="text-dark-green">{resource.downloadsCount + (isDownloaded ? 1 : 0)}</strong>
            </span>
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className={`px-6 py-3 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 shadow-md ${
                isDownloaded
                  ? 'bg-primary text-on-primary'
                  : 'bg-primary text-on-primary hover:bg-primary-hover'
              }`}
            >
              {isDownloading ? (
                <span>Preparing download...</span>
              ) : isDownloaded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Download Complete</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Document ({resource.fileSize})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
