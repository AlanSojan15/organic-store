export default function Contact() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-green-700">Contact Us</h2>
      <p>Email: support@organicstore.com</p>
      <p>Phone: +1 234 567 890</p>
      <form className="space-y-4 mt-4">
        <input type="text" placeholder="Your Name" className="border p-2 w-full rounded"/>
        <input type="email" placeholder="Your Email" className="border p-2 w-full rounded"/>
        <textarea placeholder="Message" className="border p-2 w-full rounded"></textarea>
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Send</button>
      </form>
    </div>
  )
}
