// Static markup only. Host and reporter values are always assigned through DOM APIs.
export const template = `
<style>
dialog {
  box-sizing: border-box; width: min(440px, calc(100vw - 32px)); max-height: 90dvh;
  background: #fff; color: #16191e; padding: 24px; border: 1px solid #dfe3e9;
  border-radius: 14px; box-shadow: 0 16px 70px #0f172a24; font: 14px/1.5 system-ui, sans-serif;
}
dialog::backdrop { background: #0f172a4d }
h2 { font-size: 22px; margin: 0 0 20px; letter-spacing: -.5px }
fieldset { padding: 0; border: 0; margin: 0; min-width: 0 }
label { display: block; margin-bottom: 16px; font-weight: 550 }
input, textarea { font: inherit; font-weight: 400; resize: vertical; color: inherit; background: white;
  display: block; width: 100%; padding: 9px 10px; box-sizing: border-box;
  border: 1px solid #cfd4dc; border-radius: 7px; margin-top: 6px }
small { color: #606977; font-weight: normal }
button { font: inherit; font-weight: 550; color: white; background: #17191c;
  cursor: pointer; border: 0; padding: 9px 14px; border-radius: 7px }
:disabled { opacity: .65; cursor: wait }
:focus-visible { outline: 2px solid #245fd2; outline-offset: 2px }
[data-close] { position: absolute; right: 16px; top: 18px; background: transparent; color: #383d45 }
output:not(:empty) { display: block; margin-bottom: 12px; color: #b42318 }
</style>
<dialog aria-labelledby="heading">
  <h2 id="heading">Share feedback</h2>
  <button type="button" data-close>Close</button>
  <form>
    <fieldset>
      <label>Title<input name="title" required maxlength="120" autofocus></label>
      <label>What happened?<textarea name="description" rows="4" required maxlength="4000"></textarea></label>
      <label>What did you expect to happen? <small>Optional</small><textarea name="expected" rows="2" maxlength="2000"></textarea></label>
      <output role="alert"></output>
      <button type="submit">Send feedback</button>
    </fieldset>
  </form>
  <section role="status" hidden></section>
</dialog>`
