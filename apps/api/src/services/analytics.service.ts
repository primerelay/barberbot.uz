import { Booking, Client } from '@barberbot/db';
import mongoose from 'mongoose';

const { ObjectId } = mongoose.Types;

export async function getSalonOverview(salonId: string) {
  const salonObjId = new ObjectId(salonId);

  const [
    totalClients,
    totalBookings,
    confirmedBookings,
    cancelledBookings,
    noShowCount,
    returningClients,
  ] = await Promise.all([
    Client.countDocuments({ registeredSalonIds: salonObjId }),
    Booking.countDocuments({ salonId: salonObjId }),
    Booking.countDocuments({ salonId: salonObjId, status: { $in: ['confirmed', 'completed'] } }),
    Booking.countDocuments({ salonId: salonObjId, status: 'cancelled' }),
    Booking.countDocuments({ salonId: salonObjId, status: 'no_show' }),
    Booking.aggregate([
      { $match: { salonId: salonObjId, status: { $in: ['completed', 'confirmed'] } } },
      { $group: { _id: '$clientId', count: { $sum: 1 } } },
      { $match: { count: { $gte: 2 } } },
      { $count: 'total' },
    ]).then((r) => r[0]?.total ?? 0),
  ]);

  return {
    totalClients,
    totalBookings,
    confirmedBookings,
    cancelledBookings,
    noShowCount,
    returningClients,
  };
}

export async function getBusiestHours(salonId: string) {
  const salonObjId = new ObjectId(salonId);

  const result = await Booking.aggregate([
    { $match: { salonId: salonObjId, status: { $in: ['confirmed', 'completed'] } } },
    {
      $group: {
        _id: { $substr: ['$startTime', 0, 2] },
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    { $project: { hour: '$_id', count: 1, _id: 0 } },
  ]);

  return result;
}
