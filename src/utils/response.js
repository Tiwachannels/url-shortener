// One response shape for the whole API.
export const ok = (res, data, status = 200) =>
  res.status(status).json({ success: true, data });
export const created = (res, data) => ok(res, data, 201);
export const page = (res, items, pagination) =>
  res.status(200).json({ success: true, data: items, pagination });
