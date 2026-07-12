import Header from '../components/Header'
import RegistrationContent from '../components/RegistrationContent'
import PaymentCard from '../components/PaymentCard'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

function Registration() {
  return (
    <main className="min-h-screen bg-[#F7F8FC] px-4 py-8 text-slate-700 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
        <aside className="order-2 w-full lg:order-2 lg:w-[40%]">
          <PaymentCard />
        </aside>

        <section className="order-1 w-full lg:order-1 lg:w-[60%]">
          <Header />
          <RegistrationContent />
          <ContactSection />
          <Footer />
        </section>
      </div>
    </main>
  )
}

export default Registration
