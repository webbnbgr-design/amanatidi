import { motion } from 'motion/react';
import { Scale, ShieldCheck, Award, MapPin, Phone, Mail, Clock, Menu, X, ChevronRight, Quote, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Αρχική', href: '#home' },
    { name: 'Το Γραφείο', href: '#about' },
    { name: 'Υπηρεσίες', href: '#services' },
    { name: 'Κριτικές', href: '#reviews' },
    { name: 'Επικοινωνία', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex flex-col">
            <span className={`font-serif text-xl sm:text-2xl tracking-tighter transition-colors ${scrolled ? 'text-navy-900' : 'text-navy-900 md:text-white'}`}>
              ΚΟΖΟΜΠΟΛΗ - ΑΜΑΝΑΤΙΔΗ
            </span>
            <span className={`text-[10px] uppercase tracking-[0.2em] font-medium transition-colors ${scrolled ? 'text-navy-600' : 'text-navy-500 md:text-navy-100'}`}>
              & ΣΥΝΕΡΓΑΤΕΣ | ΔΙΚΗΓΟΡΙΚΟ ΓΡΑΦΕΙΟ
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-navy-400 ${scrolled ? 'text-navy-800' : 'text-white'}`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className={`px-5 py-2.5 rounded-sm text-sm font-semibold transition-all transform hover:scale-105 active:scale-95 ${
                  scrolled 
                    ? 'bg-navy-900 text-white hover:bg-navy-800 shadow-sm' 
                    : 'bg-white text-navy-900 hover:bg-navy-100'
                }`}
              >
                ΚΛΕΙΣΤΕ ΡΑΝΤΕΒΟΥ
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${scrolled ? 'text-navy-900' : 'text-navy-900 bg-white/50'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white shadow-2xl absolute top-full left-0 w-full"
        >
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-4 text-base font-medium text-navy-900 hover:bg-navy-50 border-b border-navy-50"
              >
                {link.name}
              </a>
            ))}
            <div className="px-4 pt-4">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-3 py-4 text-base font-semibold text-white bg-navy-900 rounded-sm shadow-lg shadow-navy-900/20"
              >
                ΚΛΕΙΣΤΕ ΡΑΝΤΕΒΟΥ
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-navy-900">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 to-navy-900/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000" 
          alt="Law Office Background" 
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h2 className="text-navy-300 text-lg sm:text-xl font-medium tracking-[0.3em] uppercase mb-4 drop-shadow-sm">
            ΚΑΛΑΜΑΤΑ
          </h2>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-white leading-tight mb-8">
            Μάχιμη Δικηγορία & <br />
            <span className="text-navy-300 italic">Αφοσίωση στο Δίκαιο</span>
          </h1>
          <p className="text-navy-100 text-lg sm:text-xl mb-12 max-w-2xl font-light leading-relaxed">
            Με συνέπεια και πολυετή εμπειρία, παρέχουμε εξειδικευμένες νομικές υπηρεσίες 
            που ανταποκρίνονται στις σύγχρονες ανάγκες των εντολέων μας.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: '#f8fafc' }}
              whileTap={{ scale: 0.98 }}
              href="#contact" 
              className="px-10 py-5 bg-white text-navy-900 font-bold tracking-wide rounded-sm shadow-xl shadow-white/10 text-center transition-shadow"
            >
              ΣΥΜΒΟΥΛΕΥΤΕΙΤΕ ΜΑΣ
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.98 }}
              href="#services" 
              className="px-10 py-5 border-2 border-white/40 text-white font-bold tracking-wide rounded-sm text-center backdrop-blur-sm transition-colors"
            >
              ΟΙ ΥΠΗΡΕΣΙΕΣ ΜΑΣ
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/50">
        <span className="text-[10px] uppercase tracking-[0.3em] font-medium vertical-text">SCROLL</span>
        <motion.div 
          animate={{ height: [0, 48, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[2px] bg-white/50" 
        />
      </div>
    </section>
  );
};

const WhyUs = () => {
  const reasons = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Πολυετής Εμπειρία',
      desc: 'Δεκαετίες επιτυχημένης παρουσίας στις δικαστικές αίθουσες και τη συμβουλευτική.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: 'Συνέπεια & Ηθική',
      desc: 'Προσέγγιση βασισμένη στον κώδικα δεοντολογίας και την απόλυτη εχεμύθεια.'
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: 'Εξειδικευμένη Γνώση',
      desc: 'Βαθιά γνώση της νομολογίας σε ένα διαρκώς μεταβαλλόμενο νομικό περιβάλλον.'
    }
  ];

  return (
    <section className="py-24 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white p-10 shadow-sm border-t-2 border-navy-900 transition-shadow hover:shadow-md"
            >
              <div className="text-navy-900 mb-6">{reason.icon}</div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">{reason.title}</h3>
              <p className="text-navy-600 leading-relaxed font-light">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-navy-900 text-sm font-bold tracking-[0.2em] uppercase mb-4">ΤΟ ΓΡΑΦΕΙΟ ΜΑΣ</h2>
            <h3 className="text-3xl sm:text-4xl font-serif text-navy-900 mb-8 leading-tight">
              Παράδοση και Σύγχρονη <br />
              <span className="italic">Νομική Προσέγγιση</span>
            </h3>
            <div className="space-y-6 text-navy-700 leading-relaxed font-light text-lg">
              <p>
                Με έδρα την καρδιά της Καλαμάτας, στην οδό <strong>Αντωνοπούλου 8</strong>, το δικηγορικό μας γραφείο 
                συνεχίζει μια μακρά παράδοση νομικής υποστήριξης με κύριο γνώμονα τον άνθρωπο.
              </p>
              <p>
                Η ομάδα μας αποτελείται από την <strong>Παναγιώτα Κοζομπόλη-Αμανατίδη</strong> (Δικηγόρος και πρώην Βουλευτής), 
                τον <strong>Βασίλη Αμανατίδη</strong> και τη <strong>Χρυσόθεμι Αμανατίδη</strong>.
              </p>
              <p>
                Αυτός ο συνδυασμός εμπειρίας, βαθιάς γνώσης των δημόσιων πραγμάτων και σύγχρονης νομικής κατάρτισης 
                μας επιτρέπει να προσφέρουμε λύσεις ακόμα και στις πιο σύνθετες υποθέσεις.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-4 text-navy-900">
              <div className="w-12 h-[1px] bg-navy-900" />
              <span className="font-serif italic text-xl">Κοζομπόλη - Αμανατίδη & Συνεργάτες</span>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-4 border border-navy-100 -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1000" 
              alt="Professional Office" 
              className="w-full h-[500px] object-cover shadow-2xl rounded-sm"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 right-8 bg-navy-900 text-white p-8 max-w-xs shadow-xl hidden sm:block">
              <p className="text-sm italic font-light">
                "Η δικαιοσύνη δεν είναι απλώς ένας στόχος, είναι η καθημερινή μας μάχη."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Αστικό Δίκαιο',
      items: ['Μεταβιβάσεις Ακινήτων', 'Μισθώσεις Ακινήτων', 'Αποζημιώσεις', 'Ενοχικό Δίκαιο']
    },
    {
      title: 'Εμπράγματο & Κληρονομικό',
      items: ['Διαχείριση Κληρονομιάς', 'Διαθήκες', 'Διεκδικήσεις Ακινήτων', 'Κτηματολόγιο']
    },
    {
      title: 'Οικογενειακό Δίκαιο',
      items: ['Διαζύγια', 'Επιμέλεια Τέκνων', 'Διατροφές', 'Δικαστική Συμπαράσταση']
    },
    {
      title: 'Νομική Συμβουλευτική',
      items: ['Συμβουλευτική Επιχειρήσεων', 'Εξωδικαστική Επίλυση Διαφορών', 'Διαμεσολάβηση']
    }
  ];

  return (
    <section id="services" className="py-24 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-navy-900 text-sm font-bold tracking-[0.2em] uppercase mb-4">ΥΠΗΡΕΣΙΕΣ</h2>
          <h3 className="text-3xl sm:text-4xl font-serif text-navy-900">Τομείς Εξειδίκευσης</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-8 shadow-sm h-full flex flex-col"
            >
              <h4 className="text-lg font-bold text-navy-900 mb-6 border-b border-navy-50 pb-4">
                {service.title}
              </h4>
              <ul className="space-y-4 flex-grow">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-navy-600 text-sm font-light">
                    <ChevronRight className="w-4 h-4 text-navy-400 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    {
      name: 'Ιωάννης Παπαδόπουλος',
      text: 'Εξαιρετικός επαγγελματισμός και αμεσότητα. Το γραφείο χειρίστηκε την υπόθεση της μεταβίβασης του ακινήτου μου με απόλυτη συνέπεια.',
      stars: 5
    },
    {
      name: 'Ελένη Κωνσταντίνου',
      text: 'Η κα Κοζομπόλη και η ομάδα της μας πρόσφεραν την ασφάλεια που χρειαζόμασταν σε μια δύσκολη οικογενειακή υπόθεση. Τους ευχαριστούμε θερμά.',
      stars: 5
    },
    {
      name: 'Γεώργιος Δημητρίου',
      text: 'Βαθιά γνώση του αντικειμένου και ειλικρίνεια. Δεν υπόσχονται πράγματα που δεν γίνονται, αλλά παλεύουν για το καλύτερο δυνατό αποτέλεσμα.',
      stars: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-navy-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-navy-300 text-sm font-bold tracking-[0.2em] uppercase mb-4">ΕΜΠΙΣΤΟΣΥΝΗ</h2>
          <h3 className="text-3xl sm:text-4xl font-serif text-white">Τι λένε οι εντολείς μας</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative bg-navy-800/50 p-10 border border-navy-700 rounded-sm backdrop-blur-sm"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-navy-600 opacity-30" />
              <div className="flex gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-navy-300 text-navy-300" />
                ))}
              </div>
              <p className="text-navy-100 italic font-light leading-relaxed mb-8">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-8 h-[1px] bg-navy-400" />
                <span className="text-sm font-bold tracking-wide">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-navy-900 text-sm font-bold tracking-[0.2em] uppercase mb-4">ΕΠΙΚΟΙΝΩΝΙΑ</h2>
            <h3 className="text-3xl sm:text-4xl font-serif text-navy-900 mb-8">Είμαστε στη διάθεσή σας</h3>
            <p className="text-navy-600 text-lg font-light mb-12">
              Επικοινωνήστε μαζί μας για να προγραμματίσουμε μια συνάντηση στον χώρο μας 
              ή για οποιαδήποτε νομική συμβουλή χρειάζεστε.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="bg-navy-50 p-4 rounded-sm text-navy-900">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 mb-1">Διεύθυνση</h4>
                  <p className="text-navy-600 font-light">Αντωνοπούλου 8, Καλαμάτα, Τ.Κ. 24100</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-navy-50 p-4 rounded-sm text-navy-900">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 mb-1">Τηλέφωνο</h4>
                  <p className="text-navy-600 font-light hover:text-navy-900 transition-colors">
                    <a href="tel:2721086918">2721 086918</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-navy-50 p-4 rounded-sm text-navy-900">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 mb-1">Email</h4>
                  <p className="text-navy-600 font-light hover:text-navy-900 transition-colors">
                    <a href="mailto:amanatidi.lawoffice@gmail.com">amanatidi.lawoffice@gmail.com</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-navy-50 p-4 rounded-sm text-navy-900">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 mb-1">Ωράριο Λειτουργίας</h4>
                  <p className="text-navy-600 font-light underline decoration-navy-100">Δευτέρα - Παρασκευή: 09:00 - 14:00 & 18:00 - 21:00</p>
                  <p className="text-navy-600 font-light">Σάββατο - Κυριακή: Κλειστά</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="h-[400px] lg:h-full min-h-[400px] w-full bg-navy-50 grayscale border border-navy-100 shadow-inner overflow-hidden relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.571439243764!2d22.1120286!3d37.0425712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1361ad6f87428c05%3A0xe54e178ec6e70e9a!2sAntonopoulou%208%2C%20Kalamata%20241%2000!5e0!3m2!1sen!2sgr!4v1713765123456!5m2!1sen!2sgr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-serif text-2xl tracking-tighter mb-1">ΚΟΖΟΜΠΟΛΗ - ΑΜΑΝΑΤΙΔΗ</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-navy-400">& ΣΥΝΕΡΓΑΤΕΣ | ΔΙΚΗΓΟΡΙΚΟ ΓΡΑΦΕΙΟ</span>
          </div>
          <div className="flex gap-8 text-sm font-light text-navy-300">
            <a href="#home" className="hover:text-white transition-colors">Αρχική</a>
            <a href="#about" className="hover:text-white transition-colors">Το Γραφείο</a>
            <a href="#services" className="hover:text-white transition-colors">Υπηρεσίες</a>
            <a href="#reviews" className="hover:text-white transition-colors">Κριτικές</a>
            <a href="#contact" className="hover:text-white transition-colors">Επικοινωνία</a>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-navy-500">
          <p>© {new Date().getFullYear()} Κοζομπόλη - Αμανατίδη & Συνεργάτες. Με επιφύλαξη παντός δικαιώματος.</p>
          <p>Σχεδιασμός & Ανάπτυξη με Αφοσίωση στην Ποιότητα.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <WhyUs />
      <About />
      <Services />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
