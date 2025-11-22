'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function ResultsContent() {
  const searchParams = useSearchParams();
  const documentId = searchParams.get('id');

  if (!documentId) {
    return (
      <div className="text-center">
        <p className="text-red-600">No document ID provided</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Processing Results
      </h2>
      <p className="text-gray-600">Document ID: {documentId}</p>
      <p className="text-sm text-gray-500 mt-2">
        Results page will be implemented next...
      </p>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Document Results
          </h1>
        </div>

        <Suspense fallback={<div>Loading...</div>}>
          <ResultsContent />
        </Suspense>
      </div>
    </main>
  );
}
