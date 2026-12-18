const DATABASE_NAME = 'rahitrails-media';
const DATABASE_VERSION = 1;
const VIDEO_STORE = 'guide-intro-videos';

function openMediaDatabase() {
  if (!('indexedDB' in window)) {
    return Promise.reject(new Error('This browser does not support local video storage.'));
  }

  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(VIDEO_STORE)) {
        database.createObjectStore(VIDEO_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open local video storage.'));
  });
}

export async function saveGuideIntroVideo(file) {
  const database = await openMediaDatabase();
  const videoId = `guide-intro-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(VIDEO_STORE, 'readwrite');
    transaction.objectStore(VIDEO_STORE).put(file, videoId);
    transaction.oncomplete = () => {
      database.close();
      resolve(videoId);
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error('Could not save the introduction video locally.'));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error('Saving the introduction video was cancelled.'));
    };
  });
}

export async function getGuideIntroVideo(videoId) {
  const database = await openMediaDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(VIDEO_STORE, 'readonly');
    const request = transaction.objectStore(VIDEO_STORE).get(videoId);
    request.onsuccess = () => {
      const video = request.result || null;
      database.close();
      resolve(video);
    };
    request.onerror = () => {
      database.close();
      reject(request.error || new Error('Could not load the introduction video.'));
    };
  });
}
