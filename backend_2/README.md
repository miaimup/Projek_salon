# Backend Salon Kurang Tidur (GraphQL)

## Setup
1. `cd backend && npm install`
2. Salin `.env.example` menjadi `.env`, lalu isi koneksi DB dan `JWT_SECRET`.
3. Jalankan `sql/001_create_logins.sql` di `salon_db` (setelah backup & disetujui tim).
4. `npm run create-admin` (membuat akun ADMIN pertama dari nilai ADMIN_* di .env).
5. `npm run dev` -> http://localhost:4000/graphql (Apollo Sandbox)

Backend TIDAK memakai `sequelize.sync()`; struktur tabel dikelola lewat SQL.

## Hak akses
| Operasi | ADMIN | PELANGGAN |
|---|---|---|
| login, buatAkun (role PELANGGAN) | ya | ya (tanpa token untuk login/buatAkun) |
| buatAkun dengan role lain | ya | diabaikan |
| Baca categories/services/outfits/outfitSizes | ya | ya |
| Tambah/ubah/hapus category, service, outfit, outfitSize | ya | tidak |
| users, tambahUser, deleteUser | ya | tidak |
| userById, updateUser | semua | hanya miliknya |
| bookings, bookingById | semua | hanya miliknya |
| tambahBooking | untuk user mana pun | otomatis untuk dirinya, status pending |
| updateBooking | semua field | hanya membatalkan booking pending |
| deleteBooking | ya | tidak |

Kirim token di header: `Authorization: Bearer <token>`

## Contoh
```graphql
mutation { buatAkun(input:{nama:"Sari", no_wa:"0812", username:"sari", password:"rahasia123"}) { id_login username role } }
mutation { login(username:"sari", password:"rahasia123") { token login { role user { nama } } } }
query { me { username role user { nama } } }
query { outfits { nama_outfit harga_sewa sizes { id_size ukuran stok } } }
mutation { tambahBooking(input:{id_category:4, id_outfit:1, id_size:2, tanggal_booking:"2026-12-01"}) { id_booking status } }
mutation { logout }
```
