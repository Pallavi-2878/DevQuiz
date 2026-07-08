// Custom Lightweight Toast Event System
export const toast = {
  listeners: new Set(),
  
  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  },
  
  show(message, type = 'info') {
    this.listeners.forEach(cb => cb({ message, type, id: Date.now() + Math.random() }));
  },
  
  success(message) {
    this.show(message, 'success');
  },
  
  error(message) {
    this.show(message, 'error');
  },
  
  info(message) {
    this.show(message, 'info');
  },

  warning(message) {
    this.show(message, 'warning');
  }
};
