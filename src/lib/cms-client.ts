import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  getDb,
  handleFirestoreError,
  OperationType,
} from "./firebase";
import {
  CMS_SETTING_IDS,
  DEFAULT_SITE_CONTENT,
  normalizeDemoUrl,
  type AboutSettings,
  type AdminUserRecord,
  type BrandSettings,
  type CmsSettingId,
  type ContactSettings,
  type DemoItem,
  type HeadersSettings,
  type HeroSettings,
  type PackageItem,
  type ProcessStepItem,
  type ServiceItem,
  type SiteContent,
  type WorkItem,
} from "./cms-schema";

function asString(val: unknown, fallback: string): string {
  return typeof val === "string" ? val : fallback;
}

function asStringArray(val: unknown, fallback: string[]): string[] {
  if (!Array.isArray(val)) return fallback;
  return val.filter((v): v is string => typeof v === "string");
}

function asNumber(val: unknown, fallback: number): number {
  return typeof val === "number" && Number.isFinite(val) ? val : fallback;
}

function asBool(val: unknown, fallback: boolean): boolean {
  return typeof val === "boolean" ? val : fallback;
}

function parseBrand(raw: Record<string, unknown>): BrandSettings {
  const def = DEFAULT_SITE_CONTENT.brand;
  const rawNav =
    raw["navLabels"] && typeof raw["navLabels"] === "object"
      ? (raw["navLabels"] as Record<string, unknown>)
      : {};
  return {
    brandTop: asString(raw["brandTop"], def.brandTop),
    brandAccent: asString(raw["brandAccent"], def.brandAccent),
    tagline: asString(raw["tagline"], def.tagline),
    headerCtaLabel: asString(raw["headerCtaLabel"], def.headerCtaLabel),
    footerDesc: asString(raw["footerDesc"], def.footerDesc),
    footerCopyright: asString(raw["footerCopyright"], def.footerCopyright),
    footerNote: asString(raw["footerNote"], def.footerNote),
    waNumber: asString(raw["waNumber"], def.waNumber),
    waDisplay: asString(raw["waDisplay"], def.waDisplay),
    email: asString(raw["email"], def.email),
    contactMessage: asString(raw["contactMessage"], def.contactMessage),
    navLabels: {
      home: asString(rawNav["home"], def.navLabels.home),
      layanan: asString(rawNav["layanan"], def.navLabels.layanan),
      paketWebsite: asString(rawNav["paketWebsite"], def.navLabels.paketWebsite),
      karya: asString(rawNav["karya"], def.navLabels.karya),
      demo: asString(rawNav["demo"], def.navLabels.demo),
      proses: asString(rawNav["proses"], def.navLabels.proses),
      tentang: asString(rawNav["tentang"], def.navLabels.tentang),
      kontak: asString(rawNav["kontak"], def.navLabels.kontak),
    },
  };
}

function parseHero(raw: Record<string, unknown>): HeroSettings {
  const def = DEFAULT_SITE_CONTENT.hero;
  return {
    badge: asString(raw["badge"], def.badge),
    titleBefore: asString(raw["titleBefore"], def.titleBefore),
    titleHighlight: asString(raw["titleHighlight"], def.titleHighlight),
    titleAfter: asString(raw["titleAfter"], def.titleAfter),
    desc: asString(raw["desc"], def.desc),
    primaryCtaLabel: asString(raw["primaryCtaLabel"], def.primaryCtaLabel),
    secondaryCtaLabel: asString(raw["secondaryCtaLabel"], def.secondaryCtaLabel),
    image: asString(raw["image"], def.image),
    imageAlt: asString(raw["imageAlt"], def.imageAlt),
    cardEyebrow: asString(raw["cardEyebrow"], def.cardEyebrow),
    cardTagline: asString(raw["cardTagline"], def.cardTagline),
    pillars: asStringArray(raw["pillars"], def.pillars),
  };
}

function parseAbout(raw: Record<string, unknown>): AboutSettings {
  const def = DEFAULT_SITE_CONTENT.about;
  return {
    sectionIndex: asString(raw["sectionIndex"], def.sectionIndex),
    sectionLabel: asString(raw["sectionLabel"], def.sectionLabel),
    titleBefore: asString(raw["titleBefore"], def.titleBefore),
    titleHighlight: asString(raw["titleHighlight"], def.titleHighlight),
    titleAfter: asString(raw["titleAfter"], def.titleAfter),
    leadParagraph: asString(raw["leadParagraph"], def.leadParagraph),
    bodyParagraph: asString(raw["bodyParagraph"], def.bodyParagraph),
  };
}

function parseContact(raw: Record<string, unknown>): ContactSettings {
  const def = DEFAULT_SITE_CONTENT.contact;
  return {
    formBadge: asString(raw["formBadge"], def.formBadge),
    formTitle: asString(raw["formTitle"], def.formTitle),
    formSubtitle: asString(raw["formSubtitle"], def.formSubtitle),
    formResponseNote: asString(raw["formResponseNote"], def.formResponseNote),
    formWaButton: asString(raw["formWaButton"], def.formWaButton),
    formEmailButton: asString(raw["formEmailButton"], def.formEmailButton),
    sectionIndex: asString(raw["sectionIndex"], def.sectionIndex),
    sectionLabel: asString(raw["sectionLabel"], def.sectionLabel),
    titleBefore: asString(raw["titleBefore"], def.titleBefore),
    titleHighlight: asString(raw["titleHighlight"], def.titleHighlight),
    titleAfter: asString(raw["titleAfter"], def.titleAfter),
  };
}

function parseHeaders(raw: Record<string, unknown>): HeadersSettings {
  const def = DEFAULT_SITE_CONTENT.headers;
  return {
    servicesIndex: asString(raw["servicesIndex"], def.servicesIndex),
    servicesLabel: asString(raw["servicesLabel"], def.servicesLabel),
    servicesTitleBefore: asString(raw["servicesTitleBefore"], def.servicesTitleBefore),
    servicesTitleHighlight: asString(raw["servicesTitleHighlight"], def.servicesTitleHighlight),
    servicesTitleAfter: asString(raw["servicesTitleAfter"], def.servicesTitleAfter),
    serviceCtaLabel: asString(raw["serviceCtaLabel"], def.serviceCtaLabel),
    pricingIndex: asString(raw["pricingIndex"], def.pricingIndex),
    pricingLabel: asString(raw["pricingLabel"], def.pricingLabel),
    pricingTitleBefore: asString(raw["pricingTitleBefore"], def.pricingTitleBefore),
    pricingTitleHighlight: asString(raw["pricingTitleHighlight"], def.pricingTitleHighlight),
    pricingTitleAfter: asString(raw["pricingTitleAfter"], def.pricingTitleAfter),
    pricingPricePrefix: asString(raw["pricingPricePrefix"], def.pricingPricePrefix),
    pricingCtaLabel: asString(raw["pricingCtaLabel"], def.pricingCtaLabel),
    pricingFootnote: asString(raw["pricingFootnote"], def.pricingFootnote),
    worksIndex: asString(raw["worksIndex"], def.worksIndex),
    worksLabel: asString(raw["worksLabel"], def.worksLabel),
    worksTitleBefore: asString(raw["worksTitleBefore"], def.worksTitleBefore),
    worksTitleHighlight: asString(raw["worksTitleHighlight"], def.worksTitleHighlight),
    worksTitleAfter: asString(raw["worksTitleAfter"], def.worksTitleAfter),
    workVisitLabel: asString(raw["workVisitLabel"], def.workVisitLabel),
    processIndex: asString(raw["processIndex"], def.processIndex),
    processLabel: asString(raw["processLabel"], def.processLabel),
    processTitleBefore: asString(raw["processTitleBefore"], def.processTitleBefore),
    processTitleHighlight: asString(raw["processTitleHighlight"], def.processTitleHighlight),
    processTitleAfter: asString(raw["processTitleAfter"], def.processTitleAfter),
  };
}

export interface FetchSiteContentResult {
  content: SiteContent;
  hasSeededDocs: boolean;
}

export async function fetchSiteContent(): Promise<FetchSiteContentResult> {
  const db = getDb();
  let hasSeededDocs = false;

  let brand = DEFAULT_SITE_CONTENT.brand;
  let hero = DEFAULT_SITE_CONTENT.hero;
  let about = DEFAULT_SITE_CONTENT.about;
  let contact = DEFAULT_SITE_CONTENT.contact;
  let headers = DEFAULT_SITE_CONTENT.headers;

  try {
    const snaps = await Promise.all(
      CMS_SETTING_IDS.map((id) => getDoc(doc(db, "site_settings", id))),
    );
    for (const d of snaps) {
      if (!d.exists()) continue;
      hasSeededDocs = true;
      const data = d.data() as Record<string, unknown>;
      if (d.id === "brand") brand = parseBrand(data);
      else if (d.id === "hero") hero = parseHero(data);
      else if (d.id === "about") about = parseAbout(data);
      else if (d.id === "contact") contact = parseContact(data);
      else if (d.id === "headers") headers = parseHeaders(data);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, "site_settings");
  }

  let services = DEFAULT_SITE_CONTENT.services;
  try {
    const servicesSnap = await getDocs(
      query(collection(db, "services"), orderBy("order", "asc"), limit(30)),
    );
    if (!servicesSnap.empty) {
      hasSeededDocs = true;
      services = servicesSnap.docs.map((d, idx) => {
        const raw = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          title: asString(raw["title"], ""),
          desc: asString(raw["desc"], ""),
          image: asString(raw["image"], ""),
          order: asNumber(raw["order"], idx),
        };
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "services");
  }

  let packages = DEFAULT_SITE_CONTENT.packages;
  try {
    const packagesSnap = await getDocs(
      query(collection(db, "packages"), orderBy("order", "asc"), limit(20)),
    );
    if (!packagesSnap.empty) {
      hasSeededDocs = true;
      packages = packagesSnap.docs.map((d, idx) => {
        const raw = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          name: asString(raw["name"], ""),
          price: asString(raw["price"], ""),
          domain: asString(raw["domain"], ""),
          admin: asBool(raw["admin"], false),
          summary: asString(raw["summary"], ""),
          features: asStringArray(raw["features"], []),
          note: asString(raw["note"], ""),
          featured: asBool(raw["featured"], false),
          order: asNumber(raw["order"], idx),
        };
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "packages");
  }

  let works = DEFAULT_SITE_CONTENT.works;
  try {
    const worksSnap = await getDocs(
      query(collection(db, "works"), orderBy("order", "asc"), limit(50)),
    );
    if (!worksSnap.empty) {
      hasSeededDocs = true;
      works = worksSnap.docs.map((d, idx) => {
        const raw = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          name: asString(raw["name"], ""),
          url: asString(raw["url"], ""),
          cat: asString(raw["cat"], ""),
          logo: asString(raw["logo"], ""),
          bg: asString(raw["bg"], ""),
          order: asNumber(raw["order"], idx),
        };
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "works");
  }

  let processSteps = DEFAULT_SITE_CONTENT.processSteps;
  try {
    const processSnap = await getDocs(
      query(collection(db, "process_steps"), orderBy("order", "asc"), limit(20)),
    );
    if (!processSnap.empty) {
      hasSeededDocs = true;
      processSteps = processSnap.docs.map((d, idx) => {
        const raw = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          title: asString(raw["title"], ""),
          desc: asString(raw["desc"], ""),
          order: asNumber(raw["order"], idx),
        };
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "process_steps");
  }

  let demos = DEFAULT_SITE_CONTENT.demos;
  try {
    // Filter published == true without orderBy to avoid requiring a composite index.
    const demosSnap = await getDocs(
      query(collection(db, "demos"), where("published", "==", true), limit(50)),
    );
    if (!demosSnap.empty) {
      hasSeededDocs = true;
      demos = demosSnap.docs
        .map((d, idx) => parseDemoDoc(d.id, d.data() as Record<string, unknown>, idx))
        .sort((a, b) => a.order - b.order);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "demos");
  }

  return {
    content: {
      brand,
      hero,
      about,
      contact,
      headers,
      services,
      packages,
      works,
      processSteps,
      demos,
    },
    hasSeededDocs,
  };
}

function parseDemoDoc(id: string, raw: Record<string, unknown>, fallbackOrder: number): DemoItem {
  return {
    id,
    title: asString(raw["title"], ""),
    category: asString(raw["category"], ""),
    desc: asString(raw["desc"], ""),
    url: asString(raw["url"], ""),
    thumbnail: asString(raw["thumbnail"], ""),
    featured: asBool(raw["featured"], false),
    published: asBool(raw["published"], true),
    order: asNumber(raw["order"], fallbackOrder),
  };
}

export async function fetchAllDemosForAdmin(): Promise<DemoItem[]> {
  try {
    const snap = await getDocs(query(collection(getDb(), "demos"), limit(50)));
    if (snap.empty) return DEFAULT_SITE_CONTENT.demos;
    return snap.docs
      .map((d, idx) => parseDemoDoc(d.id, d.data() as Record<string, unknown>, idx))
      .sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "demos");
  }
}

export async function saveSiteSetting<K extends CmsSettingId>(
  settingId: K,
  data: SiteContent[K],
  uid: string,
): Promise<void> {
  const path = `site_settings/${settingId}`;
  try {
    await setDoc(doc(getDb(), "site_settings", settingId), {
      ...data,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveServiceItem(item: ServiceItem, uid: string): Promise<void> {
  const path = `services/${item.id}`;
  try {
    await setDoc(doc(getDb(), "services", item.id), {
      title: item.title.trim(),
      desc: item.desc.trim(),
      image: item.image.trim(),
      order: item.order,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteServiceItem(id: string): Promise<void> {
  const path = `services/${id}`;
  try {
    await deleteDoc(doc(getDb(), "services", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function savePackageItem(item: PackageItem, uid: string): Promise<void> {
  const path = `packages/${item.id}`;
  try {
    await setDoc(doc(getDb(), "packages", item.id), {
      name: item.name.trim(),
      price: item.price.trim(),
      domain: item.domain.trim(),
      admin: item.admin,
      summary: item.summary.trim(),
      features: item.features.map((f) => f.trim()).filter(Boolean),
      note: item.note.trim(),
      featured: item.featured,
      order: item.order,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePackageItem(id: string): Promise<void> {
  const path = `packages/${id}`;
  try {
    await deleteDoc(doc(getDb(), "packages", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function getMissingDefaultPackages(existing: PackageItem[]): PackageItem[] {
  const existingIds = new Set(existing.map((p) => p.id));
  const existingNames = new Set(existing.map((p) => p.name.trim().toUpperCase()));
  return DEFAULT_SITE_CONTENT.packages.filter(
    (p) => !existingIds.has(p.id) && !existingNames.has(p.name.trim().toUpperCase()),
  );
}

export async function seedMissingDefaultPackages(
  existing: PackageItem[],
  uid: string,
): Promise<number> {
  const missing = getMissingDefaultPackages(existing);
  if (missing.length === 0) return 0;
  const db = getDb();
  const startOrder = existing.length > 0 ? Math.max(...existing.map((p) => p.order)) + 1 : 0;
  try {
    const batch = writeBatch(db);
    const meta = { updatedAt: serverTimestamp(), updatedBy: uid };
    missing.forEach((pkg, idx) => {
      batch.set(doc(db, "packages", pkg.id), {
        name: pkg.name,
        price: pkg.price,
        domain: pkg.domain,
        admin: pkg.admin,
        summary: pkg.summary,
        features: pkg.features,
        note: pkg.note,
        featured: pkg.featured,
        order: startOrder + idx,
        ...meta,
      });
    });
    await batch.commit();
    return missing.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, "packages");
  }
}

export async function saveWorkItem(item: WorkItem, uid: string): Promise<void> {
  const path = `works/${item.id}`;
  try {
    await setDoc(doc(getDb(), "works", item.id), {
      name: item.name.trim(),
      url: item.url.trim(),
      cat: item.cat.trim(),
      logo: item.logo.trim(),
      bg: item.bg.trim(),
      order: item.order,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteWorkItem(id: string): Promise<void> {
  const path = `works/${id}`;
  try {
    await deleteDoc(doc(getDb(), "works", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveProcessStepItem(item: ProcessStepItem, uid: string): Promise<void> {
  const path = `process_steps/${item.id}`;
  try {
    await setDoc(doc(getDb(), "process_steps", item.id), {
      title: item.title.trim(),
      desc: item.desc.trim(),
      order: item.order,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteProcessStepItem(id: string): Promise<void> {
  const path = `process_steps/${id}`;
  try {
    await deleteDoc(doc(getDb(), "process_steps", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveDemoItem(item: DemoItem, uid: string): Promise<void> {
  const path = `demos/${item.id}`;
  try {
    await setDoc(doc(getDb(), "demos", item.id), {
      title: item.title.trim(),
      category: item.category.trim(),
      desc: item.desc.trim(),
      url: item.url.trim(),
      thumbnail: item.thumbnail.trim(),
      featured: item.featured,
      published: item.published,
      order: item.order,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteDemoItem(id: string): Promise<void> {
  const path = `demos/${id}`;
  try {
    await deleteDoc(doc(getDb(), "demos", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function getMissingDefaultDemos(existing: DemoItem[]): DemoItem[] {
  const existingIds = new Set(existing.map((d) => d.id));
  const existingUrls = new Set(existing.map((d) => normalizeDemoUrl(d.url)));
  return DEFAULT_SITE_CONTENT.demos.filter(
    (d) => !existingIds.has(d.id) && !existingUrls.has(normalizeDemoUrl(d.url)),
  );
}

export async function seedMissingDefaultDemos(existing: DemoItem[], uid: string): Promise<number> {
  const missing = getMissingDefaultDemos(existing);
  if (missing.length === 0) return 0;
  const db = getDb();
  const startOrder = existing.length > 0 ? Math.max(...existing.map((d) => d.order)) + 1 : 0;
  try {
    const batch = writeBatch(db);
    const meta = { updatedAt: serverTimestamp(), updatedBy: uid };
    missing.forEach((demo, idx) => {
      batch.set(doc(db, "demos", demo.id), {
        title: demo.title,
        category: demo.category,
        desc: demo.desc,
        url: demo.url,
        thumbnail: demo.thumbnail,
        featured: demo.featured,
        published: demo.published,
        order: startOrder + idx,
        ...meta,
      });
    });
    await batch.commit();
    return missing.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, "demos");
  }
}

export async function seedAllDefaultsToFirestore(uid: string): Promise<void> {
  const db = getDb();
  try {
    const batch = writeBatch(db);
    const meta = { updatedAt: serverTimestamp(), updatedBy: uid };

    batch.set(doc(db, "site_settings", "brand"), { ...DEFAULT_SITE_CONTENT.brand, ...meta });
    batch.set(doc(db, "site_settings", "hero"), { ...DEFAULT_SITE_CONTENT.hero, ...meta });
    batch.set(doc(db, "site_settings", "about"), { ...DEFAULT_SITE_CONTENT.about, ...meta });
    batch.set(doc(db, "site_settings", "contact"), { ...DEFAULT_SITE_CONTENT.contact, ...meta });
    batch.set(doc(db, "site_settings", "headers"), { ...DEFAULT_SITE_CONTENT.headers, ...meta });

    for (const s of DEFAULT_SITE_CONTENT.services) {
      batch.set(doc(db, "services", s.id), {
        title: s.title,
        desc: s.desc,
        image: s.image,
        order: s.order,
        ...meta,
      });
    }
    for (const p of DEFAULT_SITE_CONTENT.packages) {
      batch.set(doc(db, "packages", p.id), {
        name: p.name,
        price: p.price,
        domain: p.domain,
        admin: p.admin,
        summary: p.summary,
        features: p.features,
        note: p.note,
        featured: p.featured,
        order: p.order,
        ...meta,
      });
    }
    for (const w of DEFAULT_SITE_CONTENT.works) {
      batch.set(doc(db, "works", w.id), {
        name: w.name,
        url: w.url,
        cat: w.cat,
        logo: w.logo,
        bg: w.bg,
        order: w.order,
        ...meta,
      });
    }
    for (const step of DEFAULT_SITE_CONTENT.processSteps) {
      batch.set(doc(db, "process_steps", step.id), {
        title: step.title,
        desc: step.desc,
        order: step.order,
        ...meta,
      });
    }
    for (const demo of DEFAULT_SITE_CONTENT.demos) {
      batch.set(doc(db, "demos", demo.id), {
        title: demo.title,
        category: demo.category,
        desc: demo.desc,
        url: demo.url,
        thumbnail: demo.thumbnail,
        featured: demo.featured,
        published: demo.published,
        order: demo.order,
        ...meta,
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, "seed_defaults");
  }
}

export async function checkAdminAccess(user: User | null): Promise<{
  isAdmin: boolean;
  isOwner: boolean;
}> {
  if (!user || !user.emailVerified) {
    return { isAdmin: false, isOwner: false };
  }
  if (user.email === BOOTSTRAPPED_ADMIN_EMAIL) {
    return { isAdmin: true, isOwner: true };
  }
  try {
    const snap = await getDoc(doc(getDb(), "admins", user.uid));
    return { isAdmin: snap.exists(), isOwner: false };
  } catch {
    return { isAdmin: false, isOwner: false };
  }
}

export async function listAdmins(): Promise<AdminUserRecord[]> {
  try {
    const snap = await getDocs(query(collection(getDb(), "admins"), limit(30)));
    return snap.docs.map((d) => {
      const raw = d.data() as Record<string, unknown>;
      return {
        uid: d.id,
        email: asString(raw["email"], ""),
        note: asString(raw["note"], ""),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "admins");
  }
}

export async function addAdminRecord(
  uid: string,
  email: string,
  note: string,
  creatorUid: string,
): Promise<void> {
  const path = `admins/${uid}`;
  try {
    await setDoc(doc(getDb(), "admins", uid), {
      uid: uid.trim(),
      email: email.trim(),
      note: note.trim(),
      createdAt: serverTimestamp(),
      createdBy: creatorUid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminRecord(uid: string): Promise<void> {
  const path = `admins/${uid}`;
  try {
    await deleteDoc(doc(getDb(), "admins", uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
