// spell-checker: disable

import { InjectionToken } from "@angular/core";

export const Persian = {
  meta: {
    title: "سامانه توسعه کسب‌وکار ریوتو",
    description: "سامانه یکپارچه توسعه کسب‌وکار ریوتو",
  },

  brand: {
    name: "ریوتو",
  },

  common: {
    start: "شروع",
    save: "ذخیره",
    saveAndExit: "ذخیره و بازگشت",
    back: "بازگشت",
    cancel: "انصراف",
    continue: "ادامه",
    edit: "ویرایش",
    add: "افزودن",
    loading: "در حال بارگذاری…",
    optional: "اختیاری",
  },

  landing: {
    tagline: "کسب‌وکارت، یک صفحه‌ی ساده",
    headline: "یک صفحه‌ی اختصاصی برای عرضه‌ی دانش و مهارتت",
    description:
      "بدون سایت، بدون هاست، بدون دردسر. صفحه‌ات را بساز و مثل یک کارت ویزیت به‌اشتراک بگذار.",
    cta: "شروع",
  },

  auth: {
    title: "ورود یا ثبت‌نام",
    subtitle: "شماره‌ات را وارد کن تا کد تأیید برایت ارسال شود",
    phoneLabel: "شماره موبایل",
    phonePlaceholder: "۰۹۱۲۳۴۵۶۷۸۹",
    sendCode: "ارسال کد تأیید",
    otpTitle: "کد تأیید",
    otpPlaceholder: "کد ۴ رقمی پیامک شده",
    otpSubtitle_before: "کد یکبار مصرف به شماره",
    otpSubtitle_after: "پیامک شد. آن را در کادر پایید وارد کنید",
    verify: "تأیید و ورود",
    resend: "ارسال دوباره‌ی کد",
    nameTitle: "معرفی خودت",
    nameSubtitle: "برای تکمیل حساب، نام و نام‌خانوادگی‌ات را وارد کن",
    firstName: "نام",
    lastName: "نام‌خانوادگی",
    changeNumber: "تغییر شماره",
    registerTitle: "تکمیل ثبت نام",
    registerSubtitle: "نام و نام‌خانوادگی خود را وارد کنید",
    firstNamePlaceholder: "نام خود را وارد کنید",
    lastNamePlaceholder: "نام خانوادگی خود را وارد کنید",
    register: "تکمیل ثیت نام",
    zod: {
      phoneDigits: "شماره موبایل صحیح ۱۱ رقم دارد",
      otpDigits: "کد یکبار مصرف ۴ رقم دارد",
      onlyEnglishNumber: "از اعداد انگلیسی استفاده کنید",

      firstNameRequired: "نام الزامی است",
      firstNameLength: "نام باید بین ۲ تا ۵۰ کاراکتر باشد",
      firstNameInvalid: "نام فقط می‌تواند شامل حروف فارسی، انگلیسی، اعداد انگلیسی و فاصله باشد",

      lastNameRequired: "نام خانوادگی الزامی است",
      lastNameLength: "نام خانوادگی باید بین ۲ تا ۵۰ کاراکتر باشد",
      lastNameInvalid: "نام خانوادگی فقط می‌تواند شامل حروف فارسی، انگلیسی، اعداد انگلیسی و فاصله باشد",
    }
  },

  workspace: {
    dashboard: "داشبورد",
    leads: "سرنخ‌‌ها",
    totalLeadsCount: "کل سرنخ‌های شما",
    products: "خدمات",
    totalProductCounts: "کل خدمات فعال شما",
    myProfile: "صفحه من"

  },

  profile: {
    editProfile: "ویرایش پروفایل",
    addProduct: "افزودن محصول",
    addProductHint: "اولین محصول یا خدمتت را اضافه کن",
    unavailable: "غیرفعال",
    emptyProducts: "هنوز محصولی اضافه نشده",
    professionPlaceholder: "زمینه‌ی فعالیت",
    bioPlaceholder: "درباره‌ی خودت بنویس",
  },

  listing: {
    cta: "ثبت درخواست",
    leadTitle: "ثبت درخواست",
    leadSubtitle: "شماره‌ات را بگذار تا با تو تماس گرفته شود",
    leadName: "نام",
    leadPhone: "شماره موبایل",
    submit: "ثبت درخواست",
    confirmationTitle: "درخواستت ثبت شد",
    confirmationText: "به‌زودی برای پیگیری با تو تماس گرفته می‌شود.",
    backToProfile: "بازگشت به صفحه",
  },

  settings: {
    title: "ویرایش پروفایل",
    image: "تصویر پروفایل",
    uploadImage: "انتخاب تصویر",
    firstName: "نام",
    lastName: "نام‌خانوادگی",
    profession: "زمینه‌ی فعالیت",
    bio: "درباره‌ی من",
    socials: "شبکه‌های اجتماعی",
    socialPlaceholder: "نشانی صفحه",
    username: "نام کاربری",
    usernameHint: "نشانی صفحه‌ی عمومی تو",
    save: "ذخیره‌ی تغییرات",
  },

  products: {
    title: "محصولات شما",
    add: "افزودن خدمت",
    empty: "هنوز محصولی نساخته‌ای",
    emptyHint: "اولین محصول یا خدمتت را اضافه کن",
    active: "فعال",
    inactive: "غیرفعال",
  },

  productForm: {
    newTitle: "محصول تازه",
    editTitle: "ویرایش محصول",
    image: "تصویر شاخص",
    imageHint: "نسبت تصویر ۱۶:۹",
    uploadImage: "انتخاب تصویر",
    title: "عنوان",
    titlePlaceholder: "عنوان محصول یا خدمت",
    description: "توضیحات",
    descriptionPlaceholder: "توضیح کوتاهی درباره‌ی این مورد بنویس",
    state: "وضعیت",
    active: "فعال",
    inactive: "غیرفعال",
    save: "ذخیره",
  },

  panel: {
    title: "خانه",
    totalLeads: "کل درخواست‌ها",
    waitingLeads: "در انتظار پیگیری",
    settings: "تنظیمات پروفایل",
    emptyLeads: "هنوز درخواستی نیامده",
    emptyLeadsHint: "صفحه‌ات را به‌اشتراک بگذار تا اولین درخواست برسد.",
  },

  leads: {
    title: "سرنخ‌های فروش",
    empty: "هنوز درخواستی ثبت نشده",
    emptyHint: "صفحه‌ات را به‌اشتراک بگذار تا اولین درخواست برسد.",
    multiple: "چند درخواست",
    lastRequested: "آخرین درخواست",
  },

  lead: {
    title: "جزئیات درخواست",
    name: "نام",
    phone: "شماره موبایل",
    call: "تماس",
    history: "سابقه‌ی درخواست‌ها",
    notes: "یادداشت‌ها",
    notesPlaceholder: "یادداشت خصوصی خودت را بنویس",
    state: "وضعیت",
  },

  leadStates: {
    unseen: "دیده‌نشده",
    inProcess: "در حال پیگیری",
    success: "موفق",
    terminated: "پایان‌یافته",
  },

} as const

export const Locale = new InjectionToken<typeof Persian>('locale')