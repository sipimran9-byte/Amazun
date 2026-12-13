export const adminTemplate = `
  <section id="adminHandlePage" class="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
    <!-- Admin Header Banner -->
    <div class="rounded-3xl bg-gradient-to-r from-midnightNav via-indigo-950 to-royalSapphire text-white p-5 sm:p-7 shadow-xl flex flex-wrap items-center justify-between gap-4">
      <div class="space-y-1">
        <span class="inline-block px-3 py-0.5 rounded-full bg-goldAmber text-midnightNav text-[11px] font-black uppercase">
          Admin Handle Console
        </span>
        <h2 class="text-2xl sm:text-3xl font-extrabold" data-i18n="adminTitle">
          Marketplace Operations, Vendors, Orders &amp; SHA-256 Ledger
        </h2>
        <p class="text-xs sm:text-sm text-cyan-100/90" data-i18n="adminSubtitle">
          Publish products with photos and videos, onboard local stores, and manage this browser’s demo orders and ledger.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button id="backToShopperBtn" type="button" class="px-4 py-2.5 rounded-xl bg-goldAmber text-midnightNav text-xs font-black shadow cursor-pointer">
          ← Back to Public Shopper
        </button>
        <button id="resetDemoDataBtn" type="button" class="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white cursor-pointer">
          Reset Local Demo Data
        </button>
        <button id="adminLogoutBtn" type="button" class="px-3.5 py-2.5 rounded-xl border border-white/30 text-xs font-bold text-white hover:bg-white/15">Sign out</button>
      </div>
    </div>

    <!-- Admin KPI Cards -->
    <div id="adminKpiGrid" class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 tabular-bdt"></div>

    <!-- Add / Edit Product & AI Studio Preview -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <form id="productForm" class="lg:col-span-8 bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 id="productFormTitle" class="text-base sm:text-lg font-extrabold text-midnightNav">
            Add New Product to Catalog
          </h3>
          <button id="cancelEditProductBtn" type="button" class="hidden text-xs font-extrabold text-promoRose hover:underline cursor-pointer">
            Cancel Edit
          </button>
        </div>

        <input type="hidden" id="editProductId" />

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Product Name (English) *</label>
            <input id="prodNameEn" type="text" required placeholder="e.g., Sylheti Handloom Gamcha Set" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-royalSapphire" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Product Name (Bangla)</label>
            <input id="prodNameBn" type="text" placeholder="যেমন: সিলেটি তাঁতের গামছা সেট" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-royalSapphire" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Department *</label>
            <select id="prodCategory" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm font-bold text-midnightNav focus:outline-none cursor-pointer">
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Vendor Store *</label>
            <select id="prodStore" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm font-bold text-midnightNav focus:outline-none cursor-pointer">
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">AI Studio Seed *</label>
            <div class="flex gap-1.5">
              <input id="prodSeed" type="number" min="1" max="999999" value="505" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold tabular-bdt focus:outline-none focus:border-royalSapphire" />
              <button id="formRandomSeedBtn" type="button" title="Randomize Seed" class="px-2.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-midnightNav text-xs font-black cursor-pointer">
                ↻
              </button>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 tabular-bdt">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Price (৳ BDT) *</label>
            <input id="prodPrice" type="number" min="10" step="1" required placeholder="450" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:border-royalSapphire" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Stock Qty *</label>
            <input id="prodStock" type="number" min="0" step="1" required placeholder="25" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:border-royalSapphire" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Rating (1.0 - 5.0)</label>
            <input id="prodRating" type="number" min="1" max="5" step="0.1" value="4.8" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:border-royalSapphire" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Product Description</label>
          <textarea id="prodDesc" rows="2" maxlength="3000" placeholder="Describe quality, origin, dimensions, or usage details..." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-royalSapphire"></textarea>
        </div>

        <fieldset class="rounded-2xl border border-teal-100 bg-teal-50/50 p-4 space-y-4">
          <legend class="px-2 font-extrabold text-sm text-midnightNav">Listing photos &amp; video</legend>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="space-y-1.5">
              <label for="prodPhoto" class="block text-xs font-extrabold text-slate-800">Cover photo</label>
              <input id="prodPhoto" type="file" accept="image/jpeg,image/png,image/webp" class="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs" />
              <p class="text-xs text-slate-600">JPEG, PNG or WebP up to 4 MB. Without a photo, the listing uses its studio illustration.</p>
              <button id="removePhotoBtn" type="button" class="hidden text-xs font-bold text-rose-700 hover:underline">Remove photo</button>
            </div>
            <div class="space-y-1.5">
              <label for="prodVideo" class="block text-xs font-extrabold text-slate-800">Product video</label>
              <input id="prodVideo" type="file" accept="video/mp4,video/webm" class="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs" />
              <label for="prodVideoLink" class="block text-xs font-bold text-slate-700">Or paste a direct video link</label>
              <input id="prodVideoLink" type="url" maxlength="2048" placeholder="https://example.com/product.mp4" class="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs" />
              <p class="text-xs text-slate-600">MP4 or WebM up to 4 MB to upload. Use a direct HTTPS link for larger clips.</p>
              <button id="removeVideoBtn" type="button" class="hidden text-xs font-bold text-rose-700 hover:underline">Remove video</button>
            </div>
          </div>
          <p id="prodMediaStatus" class="text-xs font-bold text-slate-700" aria-live="polite"></p>
        </fieldset>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div id="commissionPreviewText" class="text-xs font-bold text-emerald-700 tabular-bdt">
            Commission (8%): ৳36 • Net Seller Payout (92%): ৳414
          </div>
          <button id="saveProductBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-royalSapphire to-vibrantTeal hover:brightness-105 text-white text-xs sm:text-sm font-extrabold shadow-lg cursor-pointer">
            Save Product to Marketplace
          </button>
        </div>
      </form>

      <!-- Live AI Studio Preview Card -->
      <div class="lg:col-span-4 bg-white rounded-3xl p-5 shadow-md border border-slate-200 flex flex-col justify-between space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-black uppercase tracking-wider text-berryPop">Listing Preview</span>
          <button id="previewRegenAiBtn" type="button" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-extrabold cursor-pointer">
            ↻ Regen AI
          </button>
        </div>
        <div class="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
          <img id="formAiPreviewImg" alt="Product Photo Preview" class="w-full h-48 object-cover" />
        </div>
        <p id="formAiPromptPreview" class="text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200 leading-relaxed"></p>
        <video id="formVideoPreview" controls playsinline preload="none" aria-label="Product video preview" class="hidden w-full max-h-52 rounded-xl bg-slate-900"></video>
      </div>
    </div>

    <!-- Product Inventory Table -->
    <div class="bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-base sm:text-lg font-extrabold text-midnightNav">Product Catalog</h3>
        <span id="adminProductCount" class="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 text-slate-700 tabular-bdt">0 products</span>
      </div>
      <div class="overflow-x-auto custom-scroll">
        <table class="w-full text-left border-collapse text-xs sm:text-sm tabular-bdt">
          <thead>
            <tr class="border-b border-slate-200 text-slate-500 text-xs uppercase">
              <th class="py-2.5 pr-3">Art</th>
              <th class="py-2.5 px-3">Product</th>
              <th class="py-2.5 px-3">Department</th>
              <th class="py-2.5 px-3">Vendor Store</th>
              <th class="py-2.5 px-3">Price</th>
              <th class="py-2.5 px-3">Stock</th>
              <th class="py-2.5 px-3">8% / 92% Split</th>
              <th class="py-2.5 pl-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody id="adminProductsTbody" class="divide-y divide-slate-100"></tbody>
        </table>
      </div>
    </div>

    <!-- Multi-Vendor Store Onboarding & Payout Ledger -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <form id="vendorForm" class="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 space-y-3.5">
        <h3 class="text-base sm:text-lg font-extrabold text-midnightNav border-b border-slate-100 pb-2.5">
          Onboard New Local Store
        </h3>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Store Name (English) *</label>
          <input id="vendorNameEn" type="text" required placeholder="e.g., Srimangal Tea & Craft Emporium" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-royalSapphire" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Store Name (Bangla)</label>
          <input id="vendorNameBn" type="text" placeholder="যেমন: শ্রীমঙ্গল চা ও ক্রাফট এম্পোরিয়াম" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-royalSapphire" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Owner Name *</label>
            <input id="vendorOwner" type="text" required placeholder="Rafiqul Islam" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-royalSapphire" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
            <input id="vendorPhone" type="text" required placeholder="01711-000000" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-royalSapphire" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Upazila *</label>
            <select id="vendorUpazila" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold text-midnightNav focus:outline-none cursor-pointer">
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Primary Department *</label>
            <select id="vendorSpecialty" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold text-midnightNav focus:outline-none cursor-pointer">
            </select>
          </div>
        </div>
        <button type="submit" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-berryPop to-promoRose text-white text-xs sm:text-sm font-extrabold shadow cursor-pointer">
          Register Partner Store (8% Commission)
        </button>
      </form>

      <div class="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 space-y-3.5">
        <h3 class="text-base sm:text-lg font-extrabold text-midnightNav border-b border-slate-100 pb-2.5">
          Partner Stores &amp; Seller Payout Summary (92% Net)
        </h3>
        <div id="adminStoresList" class="space-y-2.5 max-h-[360px] overflow-y-auto custom-scroll pr-1 tabular-bdt"></div>
      </div>
    </div>

    <!-- Upazila Delivery Zone Fee Manager -->
    <div class="bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-base sm:text-lg font-extrabold text-midnightNav">Moulvibazar Upazila Delivery Zones &amp; Fees</h3>
        <span class="text-xs font-semibold text-slate-500">Changes update Public Shopper fees &amp; ETAs immediately</span>
      </div>
      <div id="adminZonesGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 tabular-bdt"></div>
    </div>

    <!-- 5-Stage Order Dispatch Console -->
    <div class="bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-base sm:text-lg font-extrabold text-midnightNav">5-Stage Order Dispatch Console</h3>
        <span id="adminOrderCount" class="text-xs font-extrabold px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 tabular-bdt">0 orders</span>
      </div>
      <div id="adminOrdersList" class="space-y-3 tabular-bdt"></div>
    </div>

    <!-- Web Crypto SHA-256 Ledger Integrity Verification -->
    <div class="bg-midnightNav text-white rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="text-[11px] font-black uppercase tracking-wider text-goldAmber">Web Crypto Ledger Security</span>
          <h3 class="text-lg font-extrabold">SHA-256 State &amp; Transaction Integrity Check</h3>
        </div>
        <button id="verifySha256Btn" type="button" class="px-4 py-2 rounded-xl bg-gradient-to-r from-goldAmber to-amber-300 text-midnightNav text-xs font-black shadow cursor-pointer">
          Verify SHA-256 Digest
        </button>
      </div>
      <div class="bg-white/10 rounded-2xl p-3.5 border border-white/15 space-y-1.5">
        <div class="text-[11px] text-cyan-200 font-bold">Current SHA-256 Digest:</div>
        <code id="sha256DigestDisplay" class="block text-xs text-emerald-300 break-all font-mono">Computing SHA-256...</code>
      </div>
      <div id="sha256VerifyStatus" class="text-xs font-bold text-emerald-300"></div>
      <div id="ledgerEntriesList" class="space-y-1.5 max-h-48 overflow-y-auto custom-scroll text-xs font-mono tabular-bdt"></div>
    </div>
  </section>
`;
