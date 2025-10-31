import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

/**
 * Request notification permissions
 */
export async function requestNotificationPermissions() {
  if (!Device.isDevice) {
    console.warn('Notifications only work on physical devices');
    return false;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.warn('Failed to get push token for notifications!');
    return false;
  }

  return true;
}

/**
 * Get Expo push token for notifications
 */
export async function getExpoPushToken() {
  try {
    const projectId = Constants.expoConfig?.extra?.eas?.projectId;
    
    if (!projectId) {
      console.warn('Project ID not found');
      return null;
    }

    const token = await Notifications.getExpoPushTokenAsync({
      projectId,
    });

    console.log('Expo Push Token:', token.data);
    return token.data;
  } catch (error) {
    console.error('Error getting push token:', error);
    return null;
  }
}

/**
 * Configure notification channels (Android)
 */
export async function setupNotificationChannels() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });

    await Notifications.setNotificationChannelAsync('reminders', {
      name: 'Reminders',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      sound: 'default',
    });

    await Notifications.setNotificationChannelAsync('pomodoro', {
      name: 'Pomodoro Timer',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 500, 250, 500],
      sound: 'default',
    });
  }
}

/**
 * Schedule a local notification
 */
export async function scheduleNotification(
  title: string,
  body: string,
  triggerDate: Date,
  data?: any
) {
  try {
    const now = new Date();
    const secondsUntilTrigger = Math.floor((triggerDate.getTime() - now.getTime()) / 1000);
    
    if (secondsUntilTrigger <= 0) {
      console.warn('Trigger date is in the past');
      return null;
    }

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: secondsUntilTrigger,
      },
    });

    return notificationId;
  } catch (error) {
    console.error('Error scheduling notification:', error);
    return null;
  }
}

/**
 * Schedule a reminder notification
 */
export async function scheduleReminder(
  title: string,
  body: string,
  dueDate: Date,
  reminderId: string
) {
  const now = new Date();
  if (dueDate <= now) {
    console.warn('Due date is in the past');
    return null;
  }

  return await scheduleNotification(title, body, dueDate, {
    type: 'reminder',
    reminderId,
  });
}

/**
 * Send Pomodoro completion notification
 */
export async function sendPomodoroNotification(isBreak: boolean) {
  return await Notifications.scheduleNotificationAsync({
    content: {
      title: isBreak ? '☕ Break time!' : '🎯 Time to focus!',
      body: isBreak
        ? 'Take a break and recharge.'
        : 'Your break is over. Ready to get back to work?',
      sound: true,
      vibrate: [0, 250, 250, 250],
      data: { type: 'pomodoro', isBreak },
    },
    trigger: null, // Send immediately
  });
}

/**
 * Cancel a scheduled notification
 */
export async function cancelNotification(notificationId: string) {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}

/**
 * Cancel all scheduled notifications
 */
export async function cancelAllNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

/**
 * Get all scheduled notifications
 */
export async function getAllScheduledNotifications() {
  return await Notifications.getAllScheduledNotificationsAsync();
}

/**
 * Add notification received listener
 */
export function addNotificationReceivedListener(
  callback: (notification: Notifications.Notification) => void
) {
  return Notifications.addNotificationReceivedListener(callback);
}

/**
 * Add notification response listener (when user taps notification)
 */
export function addNotificationResponseListener(
  callback: (response: Notifications.NotificationResponse) => void
) {
  return Notifications.addNotificationResponseReceivedListener(callback);
}

/**
 * Initialize notifications (call this on app startup)
 */
export async function initializeNotifications() {
  const hasPermission = await requestNotificationPermissions();
  
  if (hasPermission) {
    await setupNotificationChannels();
    await getExpoPushToken();
  }

  return hasPermission;
}
