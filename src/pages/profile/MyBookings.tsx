import { useNavigate } from 'react-router-dom';
import { Calendar, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { COMPANY_INFO, VEHICLES } from '../../data/ngtowncar';
import { SavedBooking } from '../../types';
import EmptyState from '../../components/common/EmptyState';
import { GoldButton } from '../../components/common/Buttons';

export default function MyBookings() {
  const navigate = useNavigate();
  const { savedBookings } = useApp();

  const handleDownloadPdf = (booking: SavedBooking) => {
    const vehicle = VEHICLES.find((v) => v.id === booking.vehicleId);
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const margin = 48;
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 56;

    // Header
    doc.setFillColor(36, 36, 36);
    doc.rect(0, 0, pageWidth, 88, 'F');
    doc.setTextColor(214, 196, 154);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('NG Town Car', margin, 42);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('Booking Request Summary', margin, 62);

    doc.setTextColor(214, 196, 154);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(booking.id, pageWidth - margin, 42, { align: 'right' });
    doc.setTextColor(220, 220, 220);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(booking.status, pageWidth - margin, 62, { align: 'right' });

    y = 120;

    const addRow = (label: string, value?: string | number) => {
      if (value === undefined || value === null || value === '') return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(120, 120, 120);
      doc.text(label, margin, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(32, 32, 32);
      const lines = doc.splitTextToSize(String(value), pageWidth - margin * 2 - 130);
      doc.text(lines, margin + 130, y);
      y += Math.max(22, lines.length * 15 + 8);
    };

    const addSection = (title: string) => {
      y += 6;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(185, 164, 119);
      doc.text(title, margin, y);
      y += 8;
      doc.setDrawColor(230, 227, 219);
      doc.line(margin, y, pageWidth - margin, y);
      y += 18;
    };

    addSection('Trip Details');
    addRow('Ride Type', booking.rideType);
    addRow('Pickup Location', booking.pickupLocation);
    addRow('Drop-off Location', booking.dropoffLocation);
    addRow('Date & Time', `${booking.date} at ${booking.time}`);
    addRow('Vehicle', vehicle?.name || booking.vehicleId);
    addRow('Passengers', booking.passengers);
    addRow('Luggage', booking.luggage);
    if (booking.airline || booking.flightNumber) {
      addRow('Flight Info', [booking.airline, booking.flightNumber].filter(Boolean).join(' '));
    }

    addSection('Passenger Details');
    addRow('Full Name', booking.fullName);
    addRow('Email', booking.email);
    addRow('Phone', booking.phone);

    // Footer
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(130, 130, 130);
    doc.text(
      `Generated from NG Town Car • ${COMPANY_INFO.phone} • ${COMPANY_INFO.email}`,
      margin,
      doc.internal.pageSize.getHeight() - 36
    );

    doc.save(`${booking.id}.pdf`);
  };

  return (
    <AppLayout>
      <AppHeader title="My Saved Requests" subtitle="Local Booking Drafts" />

      <div className="space-y-3 p-4">
        {savedBookings.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No Saved Requests"
            description="Your local booking summaries will appear here once you start a reservation."
            action={<GoldButton onClick={() => navigate('/book')}>Book a Ride</GoldButton>}
          />
        ) : (
          savedBookings.map((b) => {
            const vehicle = VEHICLES.find((v) => v.id === b.vehicleId);
            return (
              <div
                key={b.id}
                className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#B9A477]">{b.id}</span>
                  <span className="rounded-full bg-[#ECEBE5] px-2.5 py-0.5 text-[10px] font-medium text-[#202020]">
                    {b.status === 'Handoff Pending' ? 'Saved' : b.status}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#202020]">
                  {b.pickupLocation} → {b.dropoffLocation}
                </p>
                <p className="text-xs text-[#777777]">
                  {b.date} at {b.time} • {vehicle?.name}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(b)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3 py-1.5 text-xs font-semibold text-[#202020] transition-colors hover:border-[#B9A477] hover:bg-[#ECEBE5]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#B9A477]" />
                    Download PDF
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </AppLayout>
  );
}
