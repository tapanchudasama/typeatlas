/** URL of a file under public/, with each path segment encoded (font files have brackets and commas in their names). */
export const publicUrl = (file: string) => '/' + file.split('/').map(encodeURIComponent).join('/');
