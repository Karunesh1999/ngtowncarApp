import { useParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, Car } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import FAQAccordion from '../../components/common/FAQAccordion';
import { SERVICES } from '../../data/ngtowncar';
import { GoldButton, PrimaryButton } from '../../components/common/Buttons';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <AppLayout>
      <AppHeader title={service.title} subtitle="NG Town Car Service" />

      <div className="space-y-5 p-4">
        <div className="overflow-hidden rounded-2xl border border-[#E6E3DB] bg-white shadow-sm">
          <div className="relative h-52 w-full">
            <img
              src={service.image}
              alt={service.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <h2 className="text-xl font-bold tracking-tight text-white">{service.title}</h2>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-[#202020]">Key Benefits</h3>
          <ul className="mt-3 space-y-2.5">
            {service.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-[#202020]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A477]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[#E6E3DB] bg-[#ECEBE5] p-4">
          <Car className="mt-0.5 h-5 w-5 shrink-0 text-[#242424]" />
          <div>
            <p className="text-xs font-semibold text-[#202020]">Available Fleet</p>
            <p className="mt-0.5 text-xs text-[#777777]">{service.vehicleInfo}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <GoldButton onClick={() => navigate('/quote')}>Get a Quote</GoldButton>
          <PrimaryButton onClick={() => navigate('/book')}>Book Now</PrimaryButton>
        </div>

        {service.faqs.length > 0 && (
          <div>
            <h3 className="mb-2.5 text-sm font-semibold text-[#202020]">Service FAQs</h3>
            <FAQAccordion
              items={service.faqs.map((f) => ({ question: f.q, answer: f.a }))}
            />
          </div>
        )}

        {related.length > 0 && (
          <div>
            <h3 className="mb-2.5 text-sm font-semibold text-[#202020]">Related Services</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/services/${rel.slug}`}
                  className="rounded-2xl border border-[#E6E3DB] bg-white p-3 text-xs font-semibold text-[#202020] hover:border-[#B9A477]"
                >
                  {rel.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
