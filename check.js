async function check() {
  try {
    const res = await fetch('http://localhost:3000');
    console.log('Status:', res.status);
    const text = await res.text();
    console.log('Body:', text);
  } catch (err) {
    console.error('Error:', err);
  }
}

check();
