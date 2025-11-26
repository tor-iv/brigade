import { Portfolio } from './schema';

export const mockService = {
  uploadImage: async (file: File): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Create a fake local URL for the uploaded file
        const url = URL.createObjectURL(file);
        resolve(url);
      }, 1000);
    });
  },

  savePortfolio: async (data: Portfolio): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Saved portfolio:', data);
        resolve();
      }, 1500);
    });
  },
};
