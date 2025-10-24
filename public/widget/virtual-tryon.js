/**
 * Virtual Try-On Widget
 * Embeddable script for Shopify storefronts
 */

(function() {
  'use strict';

  // Global function to open virtual try-on modal
  window.openVirtualTryOn = function(productId, productImage) {
    // Create modal container
    const modal = document.createElement('div');
    modal.id = 'virtual-tryon-modal';
    modal.innerHTML = `
      <div class="vto-modal-overlay" onclick="closeVirtualTryOn()">
        <div class="vto-modal-content" onclick="event.stopPropagation()">
          <button class="vto-close-btn" onclick="closeVirtualTryOn()">&times;</button>
          <div class="vto-modal-body">
            <h2 class="vto-title">Virtual Try-On</h2>
            <p class="vto-subtitle">Upload a photo to see how this looks on you</p>

            <div id="vto-upload-area" class="vto-upload-area">
              <input type="file" id="vto-file-input" accept="image/*" onchange="handleVTOFileSelect(event)" style="display: none;">
              <label for="vto-file-input" class="vto-upload-label">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                <p>Click to upload or drag and drop</p>
                <p class="vto-upload-hint">PNG, JPG, or WEBP (MAX. 10MB)</p>
              </label>
            </div>

            <div id="vto-processing" class="vto-processing" style="display: none;">
              <div class="vto-spinner"></div>
              <p>Creating your virtual try-on...</p>
            </div>

            <div id="vto-result" class="vto-result" style="display: none;">
              <img id="vto-result-image" src="" alt="Try-on result">
              <div class="vto-actions">
                <button onclick="resetVirtualTryOn()" class="vto-btn vto-btn-secondary">Try Another</button>
                <button onclick="closeVirtualTryOn()" class="vto-btn vto-btn-primary">Close</button>
              </div>
            </div>

            <div id="vto-error" class="vto-error" style="display: none;"></div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Store product info
    window.vtoProductId = productId;
    window.vtoProductImage = productImage;
  };

  window.closeVirtualTryOn = function() {
    const modal = document.getElementById('virtual-tryon-modal');
    if (modal) {
      modal.remove();
      document.body.style.overflow = '';
    }
  };

  window.resetVirtualTryOn = function() {
    document.getElementById('vto-upload-area').style.display = 'block';
    document.getElementById('vto-processing').style.display = 'none';
    document.getElementById('vto-result').style.display = 'none';
    document.getElementById('vto-error').style.display = 'none';
  };

  window.handleVTOFileSelect = async function(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showError('Please select an image file.');
      return;
    }

    // Show processing state
    document.getElementById('vto-upload-area').style.display = 'none';
    document.getElementById('vto-processing').style.display = 'block';
    document.getElementById('vto-error').style.display = 'none';

    // Convert file to base64
    const reader = new FileReader();
    reader.onload = async function(e) {
      const userImage = e.target.result;

      try {
        // Call the try-on API
        const response = await fetch('/api/try-on', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userImage: userImage,
            productImage: window.vtoProductImage,
            productId: window.vtoProductId,
            shopDomain: window.Shopify.shop
          })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || 'Failed to process try-on');
        }

        const data = await response.json();

        // Track usage
        await fetch('/api/track-usage', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            shopDomain: window.Shopify.shop,
            productId: window.vtoProductId
          })
        });

        // Show result
        document.getElementById('vto-processing').style.display = 'none';
        document.getElementById('vto-result').style.display = 'block';
        document.getElementById('vto-result-image').src = data.resultImage;
      } catch (error) {
        document.getElementById('vto-processing').style.display = 'none';
        showError(error.message);
      }
    };

    reader.readAsDataURL(file);
  };

  function showError(message) {
    const errorDiv = document.getElementById('vto-error');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    document.getElementById('vto-upload-area').style.display = 'block';
  }

  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    .vto-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      padding: 20px;
    }

    .vto-modal-content {
      background: white;
      border-radius: 16px;
      max-width: 600px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
    }

    .vto-close-btn {
      position: absolute;
      top: 16px;
      right: 16px;
      background: rgba(0, 0, 0, 0.1);
      border: none;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      font-size: 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }

    .vto-close-btn:hover {
      background: rgba(0, 0, 0, 0.2);
    }

    .vto-modal-body {
      padding: 48px 32px 32px;
    }

    .vto-title {
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 8px;
      text-align: center;
    }

    .vto-subtitle {
      color: #666;
      margin: 0 0 32px;
      text-align: center;
    }

    .vto-upload-area {
      border: 2px dashed #ccc;
      border-radius: 12px;
      padding: 48px 24px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s;
    }

    .vto-upload-area:hover {
      border-color: #999;
      background: #f9f9f9;
    }

    .vto-upload-label {
      cursor: pointer;
      display: block;
    }

    .vto-upload-label svg {
      margin: 0 auto 16px;
      color: #999;
    }

    .vto-upload-label p {
      margin: 8px 0;
      color: #333;
    }

    .vto-upload-hint {
      font-size: 14px;
      color: #999;
    }

    .vto-processing {
      text-align: center;
      padding: 48px 24px;
    }

    .vto-spinner {
      width: 48px;
      height: 48px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #000;
      border-radius: 50%;
      margin: 0 auto 24px;
      animation: vto-spin 1s linear infinite;
    }

    @keyframes vto-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .vto-result {
      text-align: center;
    }

    .vto-result img {
      max-width: 100%;
      border-radius: 12px;
      margin-bottom: 24px;
    }

    .vto-actions {
      display: flex;
      gap: 12px;
    }

    .vto-btn {
      flex: 1;
      padding: 14px 24px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .vto-btn-primary {
      background: #000;
      color: #fff;
    }

    .vto-btn-primary:hover {
      background: #333;
    }

    .vto-btn-secondary {
      background: #f0f0f0;
      color: #000;
    }

    .vto-btn-secondary:hover {
      background: #e0e0e0;
    }

    .vto-error {
      background: #fee;
      border: 1px solid #fcc;
      border-radius: 8px;
      padding: 16px;
      margin-top: 16px;
      color: #c00;
    }
  `;
  document.head.appendChild(style);
})();
