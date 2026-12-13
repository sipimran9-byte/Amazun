const localMedia = /^\/api\/product-media\/[0-9a-f-]{36}$/;
const identifier = /^[a-z0-9-]{1,60}$/;

export function validId(id: unknown): id is string {
  return typeof id === 'string' && identifier.test(id);
}

function textField(value: unknown, max: number) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) {
    throw new RangeError('Check the required fields and shorten any long entries.');
  }
  return value.trim();
}

function numberField(value: unknown, min: number, max: number, integer = true) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
    throw new RangeError('Check the price, stock, rating and studio seed.');
  }
  return value;
}

function mediaField(value: unknown, allowVideoLink = false) {
  if (!value) return '';
  if (typeof value === 'string' && localMedia.test(value)) return value;
  if (allowVideoLink && typeof value === 'string' && value.length <= 2048) {
    const url = URL.parse(value);
    if (url?.protocol === 'https:' && !url.username && !url.password && /\.(?:mp4|webm)$/i.test(url.pathname)) {
      return url.href;
    }
  }
  throw new RangeError('Use an uploaded file or a direct HTTPS link ending in .mp4 or .webm.');
}

export function productDetails(input: Record<string, unknown>) {
  if (!validId(input.storeId)) throw new RangeError('Choose a store.');
  return {
    nameEn: textField(input.nameEn, 120),
    nameBn: textField(input.nameBn, 120),
    category: textField(input.category, 60),
    storeId: input.storeId,
    price: numberField(input.price, 1, 100_000_000),
    stock: numberField(input.stock, 0, 1_000_000),
    seed: numberField(input.seed, 1, 2_147_483_647),
    rating: numberField(input.rating, 1, 5, false),
    descEn: textField(input.descEn, 3000),
    photo: mediaField(input.photo),
    video: mediaField(input.video, true),
  };
}

export function storeDetails(input: Record<string, unknown>) {
  return {
    nameEn: textField(input.nameEn, 120),
    nameBn: textField(input.nameBn, 120),
    owner: textField(input.owner, 120),
    phone: textField(input.phone, 25),
    upazila: textField(input.upazila, 120),
    specialty: textField(input.specialty, 60),
  };
}
