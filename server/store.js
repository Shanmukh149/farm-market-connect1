import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSeedData } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

let memoryDb = null;

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getStarterReviews() {
  return [
    {
      id: 'rev-1',
      requestId: 'seed-done-1',
      reviewerId: 'buyer-1',
      reviewerName: 'FreshHarvest Foods Pvt Ltd (Sample)',
      reviewerRole: 'buyer',
      revieweeId: 'farmer-1',
      cropName: 'Tomatoes',
      rating: 5,
      comment: 'Very fresh Grade A tomatoes, neatly packed in crates and accurate weight at farm gate.',
      createdAt: '2026-12-20T10:00:00.000Z',
    },
    {
      id: 'rev-2',
      requestId: 'seed-done-2',
      reviewerId: 'buyer-3',
      reviewerName: 'Deccan Agro Traders (Sample)',
      reviewerRole: 'buyer',
      revieweeId: 'farmer-1',
      cropName: 'Groundnuts',
      rating: 4,
      comment: 'Good dry pods with low moisture. Smooth loading and polite communication.',
      createdAt: '2026-12-22T12:30:00.000Z',
    },
    {
      id: 'rev-3',
      requestId: 'seed-done-3',
      reviewerId: 'farmer-1',
      reviewerName: 'Ramesh Reddy',
      reviewerRole: 'farmer',
      revieweeId: 'buyer-1',
      cropName: 'Tomatoes',
      rating: 5,
      comment: 'Prompt pickup and quick payment after weighing. Very transparent buyer.',
      createdAt: '2026-12-21T09:15:00.000Z',
    },
    {
      id: 'rev-4',
      requestId: 'seed-done-4',
      reviewerId: 'farmer-2',
      reviewerName: 'Lakshmi Devi',
      reviewerRole: 'farmer',
      revieweeId: 'buyer-3',
      cropName: 'Rice',
      rating: 4,
      comment: 'Fair pricing and clear transport coordination. Good experience.',
      createdAt: '2026-12-23T14:00:00.000Z',
    },
    {
      id: 'rev-5',
      requestId: 'seed-done-5',
      reviewerId: 'buyer-7',
      reviewerName: 'Vizag Fresh Produce Hub (Sample)',
      reviewerRole: 'buyer',
      revieweeId: 'farmer-7',
      cropName: 'Tomatoes',
      rating: 5,
      comment: 'Delivered on time in Visakhapatnam. Uniform bright red tomatoes, zero spoilage.',
      createdAt: '2026-12-27T08:45:00.000Z',
    },
    {
      id: 'rev-6',
      requestId: 'seed-done-6',
      reviewerId: 'farmer-7',
      reviewerName: 'Venkatesh Naidu',
      reviewerRole: 'farmer',
      revieweeId: 'buyer-7',
      cropName: 'Tomatoes',
      rating: 5,
      comment: 'Trusted local Vizag buyer! Paid full amount immediately at pickup.',
      createdAt: '2026-12-27T11:20:00.000Z',
    },
    {
      id: 'rev-7',
      requestId: 'seed-done-7',
      reviewerId: 'farmer-8',
      reviewerName: 'Padma Kumari',
      reviewerRole: 'farmer',
      revieweeId: 'buyer-8',
      cropName: 'Onions',
      rating: 4,
      comment: 'Good communication and easy delivery in Vizianagaram.',
      createdAt: '2026-12-26T16:10:00.000Z',
    },
    {
      id: 'rev-8',
      requestId: 'seed-done-8',
      reviewerId: 'buyer-8',
      reviewerName: 'Uttarandhra Agro Foods (Sample)',
      reviewerRole: 'buyer',
      revieweeId: 'farmer-8',
      cropName: 'Onions',
      rating: 5,
      comment: 'Clean cured red onions packed well. Will buy again.',
      createdAt: '2026-12-26T17:00:00.000Z',
    },
  ];
}

export function loadDb() {
  if (memoryDb) return memoryDb;
  ensureDir();
  if (!fs.existsSync(DB_FILE)) {
    memoryDb = buildSeedData();
    if (!Array.isArray(memoryDb.reviews)) memoryDb.reviews = getStarterReviews();
    saveDb(memoryDb);
    return memoryDb;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    memoryDb = JSON.parse(raw);
    // Non-destructive migration: add reviews array without touching any existing accounts or data
    if (!Array.isArray(memoryDb.reviews)) {
      memoryDb.reviews = getStarterReviews();
      saveDb(memoryDb);
    }
    return memoryDb;
  } catch (err) {
    console.error('Failed to read db.json, reseeding:', err);
    memoryDb = buildSeedData();
    if (!Array.isArray(memoryDb.reviews)) memoryDb.reviews = getStarterReviews();
    saveDb(memoryDb);
    return memoryDb;
  }
}

export function saveDb(db = memoryDb) {
  ensureDir();
  memoryDb = db;
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
}

export function resetDb() {
  ensureDir();
  memoryDb = buildSeedData();
  saveDb(memoryDb);
  return memoryDb;
}
