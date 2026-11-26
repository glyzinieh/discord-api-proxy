export default {
  async fetch(request) {
    const url = new URL(request.url);
    const targetUrl = `https://discord.com${url.pathname}${url.search}`;

    const headers = new Headers(request.headers);
    headers.set('User-Agent', 'DiscordBot (https://workers.dev, 1.0)');

    return fetch(targetUrl, {
      method: request.method,
      headers: headers,
      body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined
    });
  }
};
