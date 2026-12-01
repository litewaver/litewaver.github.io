warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
[1mdiff --git a/index.html b/index.html[m
[1mindex 162b236..57fea42 100644[m
[1m--- a/index.html[m
[1m+++ b/index.html[m
[36m@@ -1,4 +1,4 @@[m
[31m-<!DOCTYPE html>[m
[32m+[m[32m﻿<!DOCTYPE html>[m
 <html lang="en" > [m
 <head>[m
   <meta charset="UTF-8" />[m
[36m@@ -294,45 +294,77 @@[m [mI like playing bass, guitar, and making crafts in my spare time.</p>[m
 [m
 [m
 [m
[31m-  <form id="contactForm" class="max-w-md mx-auto mt-8" method="POST" action="form.php">[m
[32m+[m[32m  <form id="contactForm" class="max-w-md mx-auto mt-8">[m
   <div class="mb-4">[m
     <p>send victoria a private message:</p>[m
     <label for="name" class="block text-gray-500 font-bold mb-2">Name</label>[m
[31m-    <input   type="text"[m
[31m-                id="name"[m
[31m-                name="name"[m
[31m-                [m
[31m-                maxlength="100"[m
[31m-                placeholder="leave blank to post anonymously"[m
[31m-                type="text" id="name" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">[m
[32m+[m[32m    <input[m
[32m+[m[32m      type="text"[m
[32m+[m[32m      id="name"[m
[32m+[m[32m      name="name"[m
[32m+[m[32m      required[m
[32m+[m[32m      maxlength="100"[m
[32m+[m[32m      placeholder="Your name"[m
[32m+[m[32m      class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">[m
   </div>[m
[32m+[m
   <div class="mb-4">[m
     <label for="email" class="block text-gray-500 font-bold mb-2">Email</label>[m
[31m-    <input   type="email"[m
[31m-                id="email"[m
[31m-                name="email"[m
[31m-                required[m
[31m-                maxlength="254"[m
[31m-                placeholder="you@example.com" type="email" id="email" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">[m
[32m+[m[32m    <input[m
[32m+[m[32m      type="email"[m
[32m+[m[32m      id="email"[m
[32m+[m[32m      name="email"[m
[32m+[m[32m      required[m
[32m+[m[32m      maxlength="254"[m
[32m+[m[32m      placeholder="you@example.com"[m
[32m+[m[32m      class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">[m
   </div>[m
[32m+[m
[32m+[m[32m  <div class="mb-4">[m
[32m+[m[32m    <label for="subject" class="block text-gray-500 font-bold mb-2">Subject</label>[m
[32m+[m[32m    <input[m
[32m+[m[32m      type="text"[m
[32m+[m[32m      id="subject"[m
[32m+[m[32m      name="subject"[m
[32m+[m[32m      required[m
[32m+[m[32m      maxlength="150"[m
[32m+[m[32m      placeholder="What is your message about?"[m
[32m+[m[32m      class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">[m
[32m+[m[32m  </div>[m
[32m+[m
   <div class="mb-4">[m
     <label for="message" class="block text-gray-500 font-bold mb-2">Message</label>[m
[31m-    <textarea              id="message"[m
[31m-                name="message"[m
[31m-                required[m
[31m-                minlength="10"[m
[31m-                maxlength="5000"[m
[31m-                rows="5"[m
[31m-                placeholder="Write your message..." id="message" name="message" required minlength="10" rows="4" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"></textarea>[m
[32m+[m[32m    <textarea[m
[32m+[m[32m      id="message"[m
[32m+[m[32m      name="message"[m
[32m+[m[32m      required[m
[32m+[m[32m      minlength="10"[m
[32m+[m[32m      maxlength="5000"[m
[32m+[m[32m      rows="5"[m
[32m+[m[32m      placeholder="Write your message..."[m
[32m+[m[32m      class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"></textarea>[m
   </div>[m
[31m-      <a href="./assets/vic_joseph_resume (1).pdf" target="_blank" rel="noopener noreferrer">[m
[31m-  [m
[31m-        <p>[m
[31m-          <input type="checkbox" id="terms" name="terms" required>[m
[31m-          <label for="terms">I accept the <a href="terms.html">Terms of Service</a> and <a href="privacy.html">Privacy Policy</a>.</label>[m
[31m-      </p>[m
 [m
[31m-      <button type="submit" value="Send" id="formStatus" role="status" class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-80   transform hover:scale-105 transition-transform duration-300 ease-in-out  px-4 py-2 bg-950 border border-white rounded-lg shadow-md hover:bg-violet-300 focus:outline focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">Send Message</button>[m
[32m+[m[32m  <div class="mb-4">[m
[32m+[m[32m    <label class="flex items-start gap-2">[m
[32m+[m[32m      <input type="checkbox" id="terms" name="terms" required class="mt-1">[m
[32m+[m[32m      <span>[m
[32m+[m[32m        I accept the[m
[32m+[m[32m        <a href="terms.html" class="underline">Terms of Service</a>[m
[32m+[m[32m        and[m
[32m+[m[32m        <a href="privacy.html" class="underline">Privacy Policy</a>.[m
[32m+[m[32m      </span>[m
[32m+[m[32m    </label>[m
[32m+[m[32m  </div>[m
[32m+[m
[32m+[m[32m  <button[m
[32m+[m[32m    type="submit"[m
[32m+[m[32m    id="contactSubmit"[m
[32m+[m[32m    class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-80 transform hover:scale-105 transition-transform duration-300 ease-in-out border border-white rounded-lg shadow-md hover:bg-violet-300 focus:outline focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">[m
[32m+[m[32m    Send Message[m
[32m+[m[32m  </button>[m
[32m+[m
[32m+[m[32m  <p id="contactStatus" role="status" aria-live="polite" class="mt-4"></p>[m
 </form>[m
 [m
 [m
[36m@@ -345,14 +377,14 @@[m [mI like playing bass, guitar, and making crafts in my spare time.</p>[m
   transition-all duration-500">[m
 [m
   <p class="text-pink-200 hover:text-pink-100 transition-colors">[m
[31m-    💗 Collaborators & Contributors 💗[m
[32m+[m[32m    ðŸ’— Collaborators & Contributors ðŸ’—[m
 [m
     <br><br>[m
 [m
     <strong>[m
       <a href="https://work.calvin.press/" [m
          class="hover:text-pink-400 transition-colors">[m
[31m-        💕 Calvin Nguyen[m
[32m+[m[32m        ðŸ’• Calvin Nguyen[m
       </a>[m
     </strong>[m
 [m
[36m@@ -362,7 +394,7 @@[m [mI like playing bass, guitar, and making crafts in my spare time.</p>[m
       <a href="https://trevorwheeler.com/" [m
          class="hover:text-pink-400 transition-colors"[m
          target="_blank" rel="noopener noreferrer">[m
[31m-        💗 Trevor Wheeler[m
[32m+[m[32m        ðŸ’— Trevor Wheeler[m
       </a>[m
     </strong>[m
 [m
[36m@@ -371,7 +403,7 @@[m [mI like playing bass, guitar, and making crafts in my spare time.</p>[m
     <strong>[m
       <a href="https://www.linkedin.com/in/gregmunt/" [m
          class="hover:text-pink-400 transition-colors">[m
[31m-        💕 Greg Munt[m
[32m+[m[32m        ðŸ’• Greg Munt[m
       </a>[m
     </strong>[m
 [m
[36m@@ -380,7 +412,7 @@[m [mI like playing bass, guitar, and making crafts in my spare time.</p>[m
     <strong>[m
       <a href="#" [m
          class="hover:text-pink-400 transition-colors">[m
[31m-        💗 Dragos[m
[32m+[m[32m        ðŸ’— Dragos[m
       </a>[m
     </strong>[m
 [m
[36m@@ -429,7 +461,7 @@[m [mI like playing bass, guitar, and making crafts in my spare time.</p>[m
     <!-- Copyright -->[m
     <div class=" text-emerald-100 text-center unselectable sm:font-source-code-pro transform hover:scale-105 transition-transform duration-300 ease-in-out">[m
       <p>&copy; Victoria Joseph <span id="copyright-year"></span>[m
[31m-      <p>Made with<span style="color: #c25f6e;"> ❤</span> by vyktorya</p>[m
[32m+[m[32m      <p>Made with<span style="color: #c25f6e;"> â¤</span> by vyktorya</p>[m
     </div>[m
 [m
     <ul>[m
[36m@@ -449,7 +481,7 @@[m [mI like playing bass, guitar, and making crafts in my spare time.</p>[m
 </section>[m
 [m
 <section class="visitor-counter">[m
[31m-    <span class="counter-label">♡ PORTFOLIO VISITORS</span>[m
[32m+[m[32m    <span class="counter-label">â™¡ PORTFOLIO VISITORS</span>[m
 [m
     <div class="counter-number">[m
         <span id="global-count">000000</span>[m
[36m@@ -608,7 +640,7 @@[m [mupdateVisitorCount();[m
       });[m
     </script>[m
     [m
[32m+[m[32m<script type="module" src="/src/js/contact.js"></script>[m
 </body>[m
 </html>[m
 [m
[31m-[m
