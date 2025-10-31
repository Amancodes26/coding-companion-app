import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  getDocs,
  getDoc,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/config/firebase';
import type {
  CodingSession,
  LearningTopic,
  LearningTask,
  Reminder,
  CodeSnippet,
  PomodoroSession,
} from '@/types/firebase';

// Collection names
export const COLLECTIONS = {
  USERS: 'users',
  CODING_SESSIONS: 'coding_sessions',
  LEARNING_TOPICS: 'learning_topics',
  LEARNING_TASKS: 'learning_tasks',
  REMINDERS: 'reminders',
  CODE_SNIPPETS: 'code_snippets',
  POMODORO_SESSIONS: 'pomodoro_sessions',
};

// Helper function to convert Firestore timestamp to Date
export const timestampToDate = (timestamp: any): Date => {
  return timestamp?.toDate ? timestamp.toDate() : new Date(timestamp);
};

// Coding Sessions
export const addCodingSession = async (
  userId: string,
  sessionData: Omit<CodingSession, 'id' | 'userId'>
) => {
  const docRef = await addDoc(collection(db, COLLECTIONS.CODING_SESSIONS), {
    ...sessionData,
    userId,
    date: Timestamp.fromDate(sessionData.date),
  });
  return docRef.id;
};

export const getCodingSessions = async (userId: string, limitCount = 30) => {
  const q = query(
    collection(db, COLLECTIONS.CODING_SESSIONS),
    where('userId', '==', userId),
    orderBy('date', 'desc'),
    limit(limitCount)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    date: timestampToDate(doc.data().date),
  })) as CodingSession[];
};

// Learning Topics
export const addLearningTopic = async (
  userId: string,
  topicData: Omit<LearningTopic, 'id' | 'userId'>
) => {
  const docRef = await addDoc(collection(db, COLLECTIONS.LEARNING_TOPICS), {
    ...topicData,
    userId,
    createdAt: Timestamp.fromDate(topicData.createdAt),
  });
  return docRef.id;
};

export const getLearningTopics = async (userId: string) => {
  const q = query(
    collection(db, COLLECTIONS.LEARNING_TOPICS),
    where('userId', '==', userId),
    orderBy('order', 'asc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: timestampToDate(doc.data().createdAt),
  })) as LearningTopic[];
};

export const updateLearningTopic = async (
  topicId: string,
  updates: Partial<LearningTopic>
) => {
  const docRef = doc(db, COLLECTIONS.LEARNING_TOPICS, topicId);
  await updateDoc(docRef, updates);
};

export const deleteLearningTopic = async (topicId: string) => {
  await deleteDoc(doc(db, COLLECTIONS.LEARNING_TOPICS, topicId));
};

// Learning Tasks
export const addLearningTask = async (
  userId: string,
  taskData: Omit<LearningTask, 'id' | 'userId'>
) => {
  const docRef = await addDoc(collection(db, COLLECTIONS.LEARNING_TASKS), {
    ...taskData,
    userId,
    createdAt: Timestamp.fromDate(taskData.createdAt),
    ...(taskData.dueDate && { dueDate: Timestamp.fromDate(taskData.dueDate) }),
    ...(taskData.completedAt && {
      completedAt: Timestamp.fromDate(taskData.completedAt),
    }),
  });
  return docRef.id;
};

export const getLearningTasks = async (userId: string, topicId?: string) => {
  let q = query(
    collection(db, COLLECTIONS.LEARNING_TASKS),
    where('userId', '==', userId)
  );

  if (topicId) {
    q = query(q, where('topicId', '==', topicId));
  }

  q = query(q, orderBy('createdAt', 'desc'));

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: timestampToDate(doc.data().createdAt),
    dueDate: doc.data().dueDate
      ? timestampToDate(doc.data().dueDate)
      : undefined,
    completedAt: doc.data().completedAt
      ? timestampToDate(doc.data().completedAt)
      : undefined,
  })) as LearningTask[];
};

export const updateLearningTask = async (
  taskId: string,
  updates: Partial<LearningTask>
) => {
  const docRef = doc(db, COLLECTIONS.LEARNING_TASKS, taskId);
  const updateData: any = { ...updates };

  if (updates.completedAt) {
    updateData.completedAt = Timestamp.fromDate(updates.completedAt);
  }

  await updateDoc(docRef, updateData);
};

export const deleteLearningTask = async (taskId: string) => {
  await deleteDoc(doc(db, COLLECTIONS.LEARNING_TASKS, taskId));
};

// Reminders
export const addReminder = async (
  userId: string,
  reminderData: Omit<Reminder, 'id' | 'userId'>
) => {
  const docRef = await addDoc(collection(db, COLLECTIONS.REMINDERS), {
    ...reminderData,
    userId,
    dueDate: Timestamp.fromDate(reminderData.dueDate),
    createdAt: Timestamp.fromDate(reminderData.createdAt),
  });
  return docRef.id;
};

export const getReminders = async (userId: string, includeCompleted = false) => {
  let q = query(
    collection(db, COLLECTIONS.REMINDERS),
    where('userId', '==', userId)
  );

  if (!includeCompleted) {
    q = query(q, where('completed', '==', false));
  }

  q = query(q, orderBy('dueDate', 'asc'));

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    dueDate: timestampToDate(doc.data().dueDate),
    createdAt: timestampToDate(doc.data().createdAt),
  })) as Reminder[];
};

export const updateReminder = async (
  reminderId: string,
  updates: Partial<Reminder>
) => {
  const docRef = doc(db, COLLECTIONS.REMINDERS, reminderId);
  const updateData: any = { ...updates };

  if (updates.dueDate) {
    updateData.dueDate = Timestamp.fromDate(updates.dueDate);
  }

  await updateDoc(docRef, updateData);
};

export const deleteReminder = async (reminderId: string) => {
  await deleteDoc(doc(db, COLLECTIONS.REMINDERS, reminderId));
};

// Code Snippets
export const addCodeSnippet = async (
  userId: string,
  snippetData: Omit<CodeSnippet, 'id' | 'userId'>
) => {
  const docRef = await addDoc(collection(db, COLLECTIONS.CODE_SNIPPETS), {
    ...snippetData,
    userId,
    createdAt: Timestamp.fromDate(snippetData.createdAt),
    updatedAt: Timestamp.fromDate(snippetData.updatedAt),
  });
  return docRef.id;
};

export const getCodeSnippets = async (userId: string, language?: string) => {
  let q = query(
    collection(db, COLLECTIONS.CODE_SNIPPETS),
    where('userId', '==', userId)
  );

  if (language) {
    q = query(q, where('language', '==', language));
  }

  q = query(q, orderBy('createdAt', 'desc'));

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: timestampToDate(doc.data().createdAt),
    updatedAt: timestampToDate(doc.data().updatedAt),
  })) as CodeSnippet[];
};

export const updateCodeSnippet = async (
  snippetId: string,
  updates: Partial<CodeSnippet>
) => {
  const docRef = doc(db, COLLECTIONS.CODE_SNIPPETS, snippetId);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: Timestamp.fromDate(new Date()),
  });
};

export const deleteCodeSnippet = async (snippetId: string) => {
  await deleteDoc(doc(db, COLLECTIONS.CODE_SNIPPETS, snippetId));
};

// Pomodoro Sessions
export const addPomodoroSession = async (
  userId: string,
  sessionData: Omit<PomodoroSession, 'id' | 'userId'>
) => {
  const docRef = await addDoc(collection(db, COLLECTIONS.POMODORO_SESSIONS), {
    ...sessionData,
    userId,
    date: Timestamp.fromDate(sessionData.date),
  });
  return docRef.id;
};

export const getPomodoroSessions = async (userId: string, date?: Date) => {
  let q = query(
    collection(db, COLLECTIONS.POMODORO_SESSIONS),
    where('userId', '==', userId)
  );

  if (date) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    q = query(
      q,
      where('date', '>=', Timestamp.fromDate(startOfDay)),
      where('date', '<=', Timestamp.fromDate(endOfDay))
    );
  }

  q = query(q, orderBy('date', 'desc'));

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    date: timestampToDate(doc.data().date),
  })) as PomodoroSession[];
};
