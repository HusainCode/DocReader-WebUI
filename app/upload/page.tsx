import UploadForm from '@/components/UploadForm';

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Document Reader
          </h1>
          <p className="text-lg text-gray-600">
            Upload your PDF or image to extract text and data
          </p>
        </div>

        <UploadForm />
      </div>
    </main>
  );
}
