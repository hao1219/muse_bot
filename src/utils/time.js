function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  if (seconds === 0) return '已準備就緒';

  const parts = [];
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (days) parts.push(`${days}天`);
  if (hours) parts.push(`${hours}小時`);
  if (minutes) parts.push(`${minutes}分鐘`);
  if (secs && parts.length < 2) parts.push(`${secs}秒`);

  return parts.join('');
}

module.exports = {
  formatDuration,
};

