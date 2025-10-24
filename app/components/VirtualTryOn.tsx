import { useState } from 'react';

interface VirtualTryOnProps {
  productId: string;
  productImage: string;
  shopDomain: string;
}

export function VirtualTryOn({ productId, productImage, shopDomain }: VirtualTryOnProps) {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      setUserImage(dataUrl);
      setError(null);
      await handleTryOn(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleTryOn = async (userImageData: string) => {
    setIsProcessing(true);
    setError(null);

    try {
      // Call your backend API (which will call Gemini)
      const response = await fetch('/api/try-on', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userImage: userImageData,
          productImage,
          productId,
          shopDomain
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Try-on failed');
      }

      const data = await response.json();
      setResult(data.resultImage);

      // Track usage for billing
      await fetch('/api/track-usage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shopDomain, productId })
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate try-on');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="virtual-tryon-container p-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Virtual Try-On</h2>

        {!result ? (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <label htmlFor="user-image" className="cursor-pointer">
                <div className="space-y-2">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold text-indigo-600 hover:text-indigo-500">Upload a photo</span> or drag and drop
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 10MB</p>
                </div>
                <input
                  id="user-image"
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileSelect}
                  disabled={isProcessing}
                />
              </label>
            </div>

            {userImage && (
              <div className="mt-4">
                <img src={userImage} alt="Your photo" className="max-w-xs mx-auto rounded-lg shadow-lg" />
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {isProcessing && (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-indigo-600"></div>
                <p className="mt-4 text-gray-600">Creating your virtual try-on...</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-700 font-semibold">Try-on complete!</p>
            </div>
            <img src={result} alt="Try-on result" className="max-w-md mx-auto rounded-lg shadow-lg" />
            <button
              onClick={() => {
                setResult(null);
                setUserImage(null);
              }}
              className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              Try Another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
