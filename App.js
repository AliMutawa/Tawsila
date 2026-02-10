import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const content = {
  ar: {
    appName: 'توصيلة | Tawsila',
    subtitle: 'منصة نقل تشاركي ثنائية اللغة (نموذج احترافي أولي)',
    switchLanguage: 'English',
    tabs: {
      auth: 'المصادقة',
      passenger: 'تطبيق العميل',
      driver: 'تطبيق السائق',
      admin: 'لوحة الإدارة',
    },
    auth: {
      title: 'التسجيل وتسجيل الدخول',
      modes: { login: 'تسجيل الدخول', signup: 'إنشاء حساب' },
      accountTypes: { user: 'عميل', driver: 'سائق' },
      fields: {
        username: 'اسم المستخدم',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        phone: 'رقم الهاتف',
        profilePhoto: 'الصورة الشخصية',
        idPhoto: 'صورة الهوية',
        licensePhoto: 'صورة رخصة القيادة',
        plateNumber: 'رقم لوحة السيارة',
        carPhoto: 'صورة السيارة',
        carType: 'نوع وموديل السيارة',
      },
      forgotPassword: 'استعادة كلمة المرور',
      loginHint: 'المصادقة تشمل تسجيل الدخول الآمن ودعم استعادة كلمة المرور.',
      signupHint: 'التسجيل يفرض حقولًا مختلفة حسب نوع الحساب (عميل/سائق).',
      cta: 'متابعة',
    },
    passenger: {
      title: 'رحلة العميل',
      autoLocation: 'تحديد الموقع تلقائياً وإظهار السيارات المتاحة حولك.',
      destination: 'تحديد نقطة الانطلاق/الوصول بالخريطة أو البحث النصي.',
      rideTypes: {
        group: 'مشترك',
        express: 'سريع',
        private: 'خاص',
      },
      distance: 'المسافة بالكيلومتر',
      estimate: 'التكلفة التقديرية',
      eta: 'الوقت المتوقع للوصول (ETA)',
      communication: 'محادثة داخل التطبيق + اتصال مباشر بالسائق.',
      tracking: 'تتبع حي لحركة السيارة حتى نقطة الوصول.',
      wallet: 'المحفظة / المشاوير / الإشعارات / الإعدادات / الدعم الفني.',
      promo: 'ميزة أكواد الخصم والمشاركة (هنوصّلك).',
      hint: 'المعادلة: المسافة × معامل نوع الرحلة + رسم بداية ثابت.',
    },
    driver: {
      title: 'تطبيق السائق',
      status: 'متاح لاستقبال الطلبات',
      requestFlow: 'وصول إشعار الطلب مع خيار القبول أو الرفض.',
      navigation: 'توجيه السائق لموقع العميل ثم الوجهة النهائية.',
      communication: 'اتصال ومراسلة العميل أثناء الرحلة.',
      finish: 'إنهاء الطلب والرجوع تلقائياً إلى وضع الاستعداد.',
      wallet: 'إدارة المحفظة وطلب سحب الأرباح.',
      rating: 'متابعة التقييم وسجل الرحلات المنجزة.',
      online: 'Online',
      offline: 'Offline',
      earnings: 'أرباح اليوم',
      trips: 'رحلات اليوم',
      accept: 'معدل القبول',
    },
    admin: {
      title: 'لوحة تحكم الإدارة',
      liveCounters: 'عدادات المستخدمين والسائقين (Online / Offline).',
      userManagement: 'إدارة كاملة للملفات المرفوعة (هوية / رخصة / سيارة).',
      transactions: 'سجل المعاملات والتحويلات وخطوط السير.',
      analytics: 'تقارير يومية / أسبوعية / شهرية.',
      split: 'حساب دقيق لأرباح الشركة مقابل أرباح السائقين.',
      security: 'تخزين آمن ومحمي للبيانات الحساسة.',
      compliance: 'دعم RTL/LTR وتبديل اللغة بشكل فوري.',
      usersOnline: 'العملاء المتصلون',
      driversOnline: 'السائقون المتصلون',
      completionRate: 'نسبة إتمام الرحلات',
      revenueToday: 'إيراد اليوم',
    },
  },
  en: {
    appName: 'Tawsila | توصيلة',
    subtitle: 'Bilingual ride-sharing platform (professional prototype)',
    switchLanguage: 'العربية',
    tabs: {
      auth: 'Authentication',
      passenger: 'Passenger App',
      driver: 'Driver App',
      admin: 'Admin Dashboard',
    },
    auth: {
      title: 'Login & Registration',
      modes: { login: 'Login', signup: 'Sign Up' },
      accountTypes: { user: 'Passenger', driver: 'Driver' },
      fields: {
        username: 'Username',
        email: 'Email',
        password: 'Password',
        phone: 'Phone Number',
        profilePhoto: 'Personal Photo',
        idPhoto: 'ID Photo',
        licensePhoto: 'Driving License Photo',
        plateNumber: 'Car Plate Number',
        carPhoto: 'Car Photo',
        carType: 'Car Type & Model',
      },
      forgotPassword: 'Forgot password',
      loginHint: 'Authentication includes secure sign in and password recovery.',
      signupHint: 'Sign-up enforces different required fields for passenger/driver.',
      cta: 'Continue',
    },
    passenger: {
      title: 'Passenger Journey',
      autoLocation: 'Auto-geolocation and nearby online car availability.',
      destination: 'Set pickup/dropoff via map pin or destination search.',
      rideTypes: {
        group: 'Carpool',
        express: 'Express',
        private: 'Private',
      },
      distance: 'Distance in KM',
      estimate: 'Estimated Fare',
      eta: 'Estimated Arrival (ETA)',
      communication: 'In-app chat + direct call with the driver.',
      tracking: 'Real-time vehicle tracking until drop-off.',
      wallet: 'Wallet / Trips / Notifications / Settings / Support.',
      promo: 'Promo and sharing feature (HanoWaselak).',
      hint: 'Formula: distance × ride-type multiplier + base fare.',
    },
    driver: {
      title: 'Driver Experience',
      status: 'Available for new requests',
      requestFlow: 'Receive request notification with accept/reject action.',
      navigation: 'Navigate to pickup then final destination.',
      communication: 'Call or message the passenger during the ride.',
      finish: 'Finish trip and return to ready state automatically.',
      wallet: 'Manage wallet and request withdrawal.',
      rating: 'Track rating and completed-trip history.',
      online: 'Online',
      offline: 'Offline',
      earnings: 'Today Earnings',
      trips: 'Today Trips',
      accept: 'Accept Rate',
    },
    admin: {
      title: 'Admin Dashboard',
      liveCounters: 'Live online/offline counters for users and drivers.',
      userManagement: 'Full access to uploaded verification documents.',
      transactions: 'Transactions, transfers, and routes ledger.',
      analytics: 'Daily / Weekly / Monthly reporting.',
      split: 'Accurate company vs driver earnings split.',
      security: 'Secure storage for sensitive user data.',
      compliance: 'Instant RTL/LTR language switching.',
      usersOnline: 'Users Online',
      driversOnline: 'Drivers Online',
      completionRate: 'Trip Completion Rate',
      revenueToday: 'Today Revenue',
    },
  },
};

const ridePricing = {
  group: 1.0,
  express: 1.5,
  private: 1.25,
};

const baseFare = 3;

export default function App() {
  const [lang, setLang] = useState('ar');
  const [activeTab, setActiveTab] = useState('auth');

  const [authMode, setAuthMode] = useState('login');
  const [accountType, setAccountType] = useState('user');

  const [distance, setDistance] = useState('12');
  const [rideType, setRideType] = useState('group');

  const [isDriverOnline, setIsDriverOnline] = useState(true);

  const t = content[lang];
  const rtl = lang === 'ar';

  const distanceNum = Number(distance);
  const estimatedFare = useMemo(() => {
    if (Number.isNaN(distanceNum) || distanceNum <= 0) return '0.00';
    return (distanceNum * ridePricing[rideType] + baseFare).toFixed(2);
  }, [distanceNum, rideType]);

  const etaMin = useMemo(() => {
    if (Number.isNaN(distanceNum) || distanceNum <= 0) return 0;
    const speed = rideType === 'express' ? 0.85 : rideType === 'private' ? 0.95 : 1.1;
    return Math.max(4, Math.round(distanceNum * speed + 3));
  }, [distanceNum, rideType]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={[styles.heroTitle, rtl && styles.rtlText]}>{t.appName}</Text>
          <Text style={[styles.heroSubtitle, rtl && styles.rtlText]}>{t.subtitle}</Text>
          <TouchableOpacity
            style={[styles.languageButton, rtl && styles.languageButtonRtl]}
            onPress={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
          >
            <Text style={styles.languageButtonText}>{t.switchLanguage}</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.tabRow, rtl && styles.rowRtl]}>
          {Object.entries(t.tabs).map(([key, label]) => (
            <TouchableOpacity
              key={key}
              onPress={() => setActiveTab(key)}
              style={[styles.tab, activeTab === key && styles.tabActive]}
            >
              <Text style={[styles.tabText, activeTab === key && styles.tabTextActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 'auth' && (
          <Section title={t.auth.title} rtl={rtl}>
            <ToggleRow
              rtl={rtl}
              value={authMode}
              onChange={setAuthMode}
              options={[
                { key: 'login', label: t.auth.modes.login },
                { key: 'signup', label: t.auth.modes.signup },
              ]}
            />

            <ToggleRow
              rtl={rtl}
              value={accountType}
              onChange={setAccountType}
              options={[
                { key: 'user', label: t.auth.accountTypes.user },
                { key: 'driver', label: t.auth.accountTypes.driver },
              ]}
            />

            <Input rtl={rtl} placeholder={t.auth.fields.email} keyboardType="email-address" />
            <Input rtl={rtl} placeholder={t.auth.fields.password} secureTextEntry />

            {authMode === 'signup' && (
              <>
                <Input rtl={rtl} placeholder={t.auth.fields.username} />
                <Input rtl={rtl} placeholder={t.auth.fields.phone} keyboardType="phone-pad" />
                <Input rtl={rtl} placeholder={t.auth.fields.profilePhoto} />
                <Input rtl={rtl} placeholder={t.auth.fields.idPhoto} />

                {accountType === 'driver' && (
                  <>
                    <Input rtl={rtl} placeholder={t.auth.fields.licensePhoto} />
                    <Input rtl={rtl} placeholder={t.auth.fields.plateNumber} />
                    <Input rtl={rtl} placeholder={t.auth.fields.carPhoto} />
                    <Input rtl={rtl} placeholder={t.auth.fields.carType} />
                  </>
                )}
              </>
            )}

            <Text style={[styles.hint, rtl && styles.rtlText]}>
              {authMode === 'login' ? t.auth.loginHint : t.auth.signupHint}
            </Text>
            {authMode === 'login' && <Text style={[styles.link, rtl && styles.rtlText]}>{t.auth.forgotPassword}</Text>}
            <TouchableOpacity style={styles.ctaButton}>
              <Text style={styles.ctaText}>{t.auth.cta}</Text>
            </TouchableOpacity>
          </Section>
        )}

        {activeTab === 'passenger' && (
          <Section title={t.passenger.title} rtl={rtl}>
            <Bullet rtl={rtl} text={t.passenger.autoLocation} />
            <Bullet rtl={rtl} text={t.passenger.destination} />

            <ToggleRow
              rtl={rtl}
              value={rideType}
              onChange={setRideType}
              options={[
                { key: 'group', label: t.passenger.rideTypes.group },
                { key: 'express', label: t.passenger.rideTypes.express },
                { key: 'private', label: t.passenger.rideTypes.private },
              ]}
            />

            <Input
              rtl={rtl}
              placeholder={t.passenger.distance}
              keyboardType="numeric"
              value={distance}
              onChangeText={setDistance}
            />

            <View style={[styles.metricsRow, rtl && styles.rowRtl]}>
              <MetricCard label={t.passenger.estimate} value={`$${estimatedFare}`} />
              <MetricCard label={t.passenger.eta} value={`${etaMin} min`} />
            </View>

            <Text style={[styles.hint, rtl && styles.rtlText]}>{t.passenger.hint}</Text>
            <Bullet rtl={rtl} text={t.passenger.communication} />
            <Bullet rtl={rtl} text={t.passenger.tracking} />
            <Bullet rtl={rtl} text={t.passenger.wallet} />
            <Bullet rtl={rtl} text={t.passenger.promo} />
          </Section>
        )}

        {activeTab === 'driver' && (
          <Section title={t.driver.title} rtl={rtl}>
            <View style={[styles.switchRow, rtl && styles.rowRtl]}>
              <Text style={[styles.switchLabel, rtl && styles.rtlText]}>
                {t.driver.status}: {isDriverOnline ? t.driver.online : t.driver.offline}
              </Text>
              <Switch value={isDriverOnline} onValueChange={setIsDriverOnline} />
            </View>

            <View style={[styles.metricsRow, rtl && styles.rowRtl]}>
              <MetricCard label={t.driver.earnings} value="$124" />
              <MetricCard label={t.driver.trips} value="9" />
              <MetricCard label={t.driver.accept} value="92%" />
            </View>

            <Bullet rtl={rtl} text={t.driver.requestFlow} />
            <Bullet rtl={rtl} text={t.driver.navigation} />
            <Bullet rtl={rtl} text={t.driver.communication} />
            <Bullet rtl={rtl} text={t.driver.finish} />
            <Bullet rtl={rtl} text={t.driver.wallet} />
            <Bullet rtl={rtl} text={t.driver.rating} />
          </Section>
        )}

        {activeTab === 'admin' && (
          <Section title={t.admin.title} rtl={rtl}>
            <View style={[styles.metricsRow, rtl && styles.rowRtl]}>
              <MetricCard label={t.admin.usersOnline} value="1,248" />
              <MetricCard label={t.admin.driversOnline} value="317" />
            </View>
            <View style={[styles.metricsRow, rtl && styles.rowRtl]}>
              <MetricCard label={t.admin.completionRate} value="95%" />
              <MetricCard label={t.admin.revenueToday} value="$8,420" />
            </View>

            <Bullet rtl={rtl} text={t.admin.liveCounters} />
            <Bullet rtl={rtl} text={t.admin.userManagement} />
            <Bullet rtl={rtl} text={t.admin.transactions} />
            <Bullet rtl={rtl} text={t.admin.analytics} />
            <Bullet rtl={rtl} text={t.admin.split} />
            <Bullet rtl={rtl} text={t.admin.security} />
            <Bullet rtl={rtl} text={t.admin.compliance} />
          </Section>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, rtl, children }) {
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, rtl && styles.rtlText]}>{title}</Text>
      {children}
    </View>
  );
}

function Bullet({ text, rtl }) {
  return <Text style={[styles.bullet, rtl && styles.rtlText]}>• {text}</Text>;
}

function Input({ rtl, ...props }) {
  return (
    <TextInput
      style={[styles.input, rtl && styles.rtlText]}
      placeholderTextColor="#8ea0bd"
      {...props}
    />
  );
}

function ToggleRow({ options, value, onChange, rtl }) {
  return (
    <View style={[styles.toggleRow, rtl && styles.rowRtl]}>
      {options.map((option) => {
        const active = option.key === value;
        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.togglePill, active && styles.togglePillActive]}
            onPress={() => onChange(option.key)}
          >
            <Text style={[styles.toggleText, active && styles.toggleTextActive]}>{option.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function MetricCard({ label, value }) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#eef3fb',
  },
  container: {
    padding: 16,
    gap: 12,
    paddingBottom: 36,
  },
  hero: {
    backgroundColor: '#111f36',
    borderRadius: 16,
    padding: 16,
  },
  heroTitle: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 24,
  },
  heroSubtitle: {
    color: '#d3def3',
    marginTop: 4,
    fontSize: 13,
  },
  languageButton: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#2f5ca8',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  languageButtonRtl: {
    alignSelf: 'flex-end',
  },
  languageButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
  tabRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tab: {
    backgroundColor: '#f9fbff',
    borderWidth: 1,
    borderColor: '#d0dced',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tabActive: {
    borderColor: '#2e67ce',
    backgroundColor: '#e7f0ff',
  },
  tabText: {
    color: '#2f4f7f',
    fontWeight: '600',
    fontSize: 13,
  },
  tabTextActive: {
    color: '#1c4fa8',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#dbe4f2',
    padding: 14,
    gap: 8,
  },
  sectionTitle: {
    color: '#152947',
    fontWeight: '800',
    fontSize: 17,
    marginBottom: 4,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  togglePill: {
    borderWidth: 1,
    borderColor: '#bed0e9',
    backgroundColor: '#f7faff',
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  togglePillActive: {
    backgroundColor: '#e8f0ff',
    borderColor: '#2f69d0',
  },
  toggleText: {
    fontWeight: '600',
    color: '#36537f',
  },
  toggleTextActive: {
    color: '#1f52a6',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d3deee',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    color: '#172a48',
    backgroundColor: '#fbfdff',
  },
  hint: {
    color: '#4c5e7e',
    fontSize: 13,
  },
  link: {
    color: '#1e5dc3',
    fontWeight: '600',
  },
  ctaButton: {
    marginTop: 2,
    backgroundColor: '#235ec2',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 11,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
  },
  bullet: {
    color: '#405473',
    fontSize: 14,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  metricCard: {
    minWidth: 110,
    flex: 1,
    backgroundColor: '#f5f9ff',
    borderWidth: 1,
    borderColor: '#d4e0f4',
    borderRadius: 10,
    padding: 10,
    gap: 2,
  },
  metricValue: {
    color: '#163b7a',
    fontWeight: '800',
    fontSize: 16,
  },
  metricLabel: {
    color: '#4c6286',
    fontSize: 12,
    fontWeight: '600',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f6f9ff',
    borderWidth: 1,
    borderColor: '#dbe4f3',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  switchLabel: {
    color: '#1f365b',
    fontWeight: '700',
    flex: 1,
    paddingRight: 8,
  },
  rowRtl: {
    flexDirection: 'row-reverse',
  },
  rtlText: {
    textAlign: 'right',
  },
});
