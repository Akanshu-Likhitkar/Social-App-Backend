const { generateCaption } = require('./src/service/ai.service');

(async () => {
  const dummyBase64 = Buffer.from('test').toString('base64');
  try {
    const caption = await generateCaption(dummyBase64);
    console.log('Caption:', caption);
  } catch (err) {
    console.error('Error during test:', err);
  }
})();