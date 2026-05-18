# Solar Lead Management Database Schema

This MERN version uses MongoDB with a single `leads` collection.

## leads

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `_id` | ObjectId | Yes | MongoDB primary key |
| `fullName` | String | Yes | 2-80 characters |
| `phone` | String | Yes | 10 digits, indexed |
| `email` | String | Yes | Lowercase email, indexed |
| `location` | String | Yes | City/location, indexed |
| `propertyType` | String enum | Yes | Residential, Commercial, Industrial |
| `systemSize` | Number | Yes | Range: 1-100 kW |
| `source` | String enum | Yes | Website, Referral, Walk-in, Social Media |
| `status` | String enum | Yes | New Lead, Contacted, Site Visit Scheduled, Proposal Sent, Won, Lost |
| `notes` | String | No | Up to 500 characters |
| `createdAt` | Date | Yes | Added by Mongoose timestamps |
| `updatedAt` | Date | Yes | Added by Mongoose timestamps |

## Indexes

- `phone`
- `email`
- `location`
- `status`
- compound index: `status + createdAt`

## Sample Data

Run this command from the `backend` folder:

```bash
npm run seed
```
