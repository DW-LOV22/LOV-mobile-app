import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function setupNotifications() {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('Notification permissions not granted');
      return;
    }
  } catch (error) {
    console.error('Error setting up notifications:', error);
  }
}

export async function sendDailyNotification() {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '✦ Daily Word',
        body: 'Your scripture and prayer await',
        data: { screen: 'DailyWord' },
      },
      trigger: {
        hour: 8,
        minute: 0,
        repeats: true,
      },
    });
  } catch (error) {
    console.error('Error scheduling notification:', error);
  }
}