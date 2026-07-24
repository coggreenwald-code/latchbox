exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }
  const { action } = JSON.parse(event.body);
  const functionName = action === "open" ? "openLatch" : "closeLatch";
  const deviceId = process.env.PARTICLE_DEVICE_ID;
  const token = process.env.PARTICLE_TOKEN;
  const url = `https://api.particle.io/v1/devices/${deviceId}/${functionName}`;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `access_token=${token}&args=${action}`,
    });
    const data = await response.json();
    return { statusCode: 200, body: JSON.stringify({ success: true, result: data }) };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ success: false, error: error.message }) };
  }
};
