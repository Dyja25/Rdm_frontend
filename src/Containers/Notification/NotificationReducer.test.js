import { describe, expect, it } from 'vitest';
import { notificationReducer } from './NotificationReducer';
import * as types from './NotificationActionTypes';
describe('Meldingen zonder vastlopende lijsten of verborgen fouten', () => {
  it.each([[types.GET_PRESENT_NOTIFICATIONS_SUCCESS, 'presentNotifications'], [types.GET_PAST_NOTIFICATIONS_SUCCESS, 'pastNotifications']])('vangt lege of ongeldige lijstreacties af', (type, key) => {
    expect(notificationReducer(undefined, { type, payload: null })[key]).toEqual([]);
  });
  it('bewaart een wijzigfout en wist hem bij een nieuwe poging', () => {
    const failed = notificationReducer(undefined, { type: types.UPDATE_NOTIFICATION_BY_ID_FAILURE });
    expect(failed.updatingNotificationError).toBe(true);
    expect(notificationReducer(failed, { type: types.UPDATE_NOTIFICATION_BY_ID_REQUEST }).updatingNotificationError).toBe(false);
  });
  it('werkt dezelfde melding in beide lijsten bij zonder de oude state te wijzigen', () => {
    const item = { notificationId: 'N-1', notificationReadInd: false };
    const state = { ...notificationReducer(undefined, {}), presentNotifications: [item], pastNotifications: [item] };
    const payload = { ...item, notificationReadInd: true };
    const next = notificationReducer(state, { type: types.UPDATE_NOTIFICATION_BY_ID_SUCCESS, payload });
    expect(next.presentNotifications[0]).toEqual(payload);
    expect(next.pastNotifications[0]).toEqual(payload);
    expect(state.presentNotifications[0].notificationReadInd).toBe(false);
  });
});
