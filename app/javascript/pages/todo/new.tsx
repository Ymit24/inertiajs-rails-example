import { Form } from "@inertiajs/react";

export default function () {
  return (
    <>
      <h1>New Todo</h1>
      <Form action="/todo" method="post">
        <input type="text" name="name" />
        <button type="submit">Create Todo</button>
      </Form>
    </>
  );
}
