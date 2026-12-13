import { api, auth, createEventOrFail, registerAdmin, registerUser, resetDb } from './helpers';

beforeEach(() => resetDb());

describe('DELETE /api/events/:id', () => {
  it('returns 404 for an id that does not exist', async () => {
    const admin = await registerAdmin();
    await api().delete('/api/events/4242').set(...auth(admin.token)).expect(404);
  });

  it('refuses a normal user', async () => {
    const admin = await registerAdmin();
    const user = await registerUser();
    const event = await createEventOrFail(admin.token);

    await api().delete(`/api/events/${event.id}`).set(...auth(user.token)).expect(403);
  });

  it('lets an admin delete an event and takes it out of the list', async () => {
    const admin = await registerAdmin();
    const event = await createEventOrFail(admin.token);

    await api().delete(`/api/events/${event.id}`).set(...auth(admin.token)).expect(204);

    const list = await api().get('/api/events').set(...auth(admin.token)).expect(200);
    expect(list.body.events.map((item: { id: number }) => item.id)).not.toContain(event.id);
  });
  it('keeps confirmed and cancelled booking history when an event is removed', async () => {
    const admin = await registerAdmin();
    const user = await registerUser();
    const event = await createEventOrFail(admin.token);
    const book = () => api().post(`/api/events/${event.id}/book`).set(...auth(user.token)).send({ tickets: 1 });
    const earlier = await book().expect(201);
    await api().post(`/api/bookings/${earlier.body.booking.id}/cancel`).set(...auth(user.token)).expect(200);
    const later = await book().expect(201);

    await api().delete(`/api/events/${event.id}`).set(...auth(admin.token)).expect(204);
    await api().get(`/api/events/${event.id}`).set(...auth(user.token)).expect(404);
    await api().get(`/api/events/search?name=${encodeURIComponent(event.name)}`).set(...auth(user.token))
      .expect(200, { events: [] });
    await book().expect(404);

    const history = await api().get('/api/bookings/me').set(...auth(user.token)).expect(200);
    expect(history.body.bookings).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: earlier.body.booking.id, status: 'cancelled', event: expect.objectContaining({ name: event.name }) }),
      expect.objectContaining({ id: later.body.booking.id, status: 'confirmed', event: expect.objectContaining({ name: event.name }) }),
    ]));
    await api().post(`/api/bookings/${later.body.booking.id}/cancel`).set(...auth(user.token)).expect(200);
  });
});
