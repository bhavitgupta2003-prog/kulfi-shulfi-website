/* ============================================================
   KULFI SHULFI — SITE CONTENT
   This is the ONE file you edit to update the website:
   flavours, stores, job openings, contact details, form setup.
   ============================================================ */

window.KS = {

  /* ---------- 1. SETTINGS ---------- */
  config: {
    // FORMS: paste your form endpoint here (e.g. a Formspree / Web3Forms / Getform URL).
    // Until you do, the enquiry & careers forms show a "not connected yet" message
    // so no enquiry is silently lost.
    businessFormEndpoint: "",   // e.g. "https://formspree.io/f/xxxxxxx"
    careersFormEndpoint:  "",   // can be the same or a different endpoint (needs file-upload support for resumes)

    // CONTACT DETAILS — leave "" to hide. They appear in the footer.
    email:     "bombaykulfis@gmail.com",
    phone:     "+91 9742063456",
    phone2:    "+91 9810279465",   // optional second number
    phone3:    "+91 9620923840",   // optional third number
    address:   "",
    instagram: "",   // full URL
    facebook:  "",
    youtube:   "",
    linkedin:  "",
    whatsapp:  ""
  },

  /* ---------- 2. KULFI RANGE ----------
     name  : flavour name shown on the card
     image : path to the photo (assets/img/<category>/<file>.jpg)
     desc  : short description (optional — shown only when filled in)
     To add a flavour: copy one line, change name/image, add the photo to the folder.
     To remove one: delete its line. */
  stick: [
    { name: "Malai",             image: "assets/img/stick/malai.jpg",             desc: "" },
    { name: "Kesar Pista",       image: "assets/img/stick/kesar-pista.jpg",       desc: "" },
    { name: "Kesar Badam",       image: "assets/img/stick/kesar-badam.jpg",       desc: "" },
    { name: "Pista",             image: "assets/img/stick/pista.jpg",             desc: "" },
    { name: "Gulkand",           image: "assets/img/stick/gulkand.jpg",           desc: "" },
    { name: "Paan",              image: "assets/img/stick/paan.jpg",              desc: "" },
    { name: "Mango",             image: "assets/img/stick/mango.jpg",             desc: "" },
    { name: "Tender Coconut",    image: "assets/img/stick/tender-coconut.jpg",    desc: "" },
    { name: "Litchi",            image: "assets/img/stick/litchi.jpg",            desc: "" },
    { name: "Strawberry",        image: "assets/img/stick/strawberry.jpg",        desc: "" },
    { name: "Blackcurrant",      image: "assets/img/stick/blackcurrant.jpg",      desc: "" },
    { name: "Chilli Guava",      image: "assets/img/stick/chilli-guava.jpg",      desc: "" },
    { name: "Butterscotch",      image: "assets/img/stick/butterscotch.jpg",      desc: "" },
    { name: "Chocolate",         image: "assets/img/stick/chocolate.jpg",         desc: "" },
    { name: "Choco Almond",      image: "assets/img/stick/choco-almond.jpg",      desc: "" },
    { name: "Death by Chocolate",image: "assets/img/stick/death-by-chocolate.jpg",desc: "" }
  ],

  /* Sugar-free stick kulfis (shown as a sub-section under Stick Kulfis) */
  sugarfree: [
    { name: "Sugar-Free Malai",       image: "assets/img/stick/malai.jpg",       desc: "" },
    { name: "Sugar-Free Kesar Pista", image: "assets/img/stick/kesar-pista.jpg", desc: "" }
  ],

  slice: [
    { name: "Malai",             image: "assets/img/slice/malai.jpg",             desc: "" },
    { name: "Kesar Pista",       image: "assets/img/slice/kesar-pista.jpg",       desc: "" },
    { name: "Kesar Badam",       image: "assets/img/slice/kesar-badam.jpg",       desc: "" },
    { name: "Pista",             image: "assets/img/slice/pista.jpg",             desc: "" },
    { name: "Gulkand",           image: "assets/img/slice/gulkand.jpg",           desc: "" },
    { name: "Paan",              image: "assets/img/slice/paan.jpg",              desc: "" },
    { name: "Mango",             image: "assets/img/slice/mango.jpg",             desc: "" },
    { name: "Tender Coconut",    image: "assets/img/slice/tender-coconut.jpg",    desc: "" },
    { name: "Litchi",            image: "assets/img/slice/litchi.jpg",            desc: "" },
    { name: "Strawberry",        image: "assets/img/slice/strawberry.jpg",        desc: "" },
    { name: "Blackcurrant",      image: "assets/img/slice/blackcurrant.jpg",      desc: "" },
    { name: "Chilli Guava",      image: "assets/img/slice/chilli-guava.jpg",      desc: "" },
    { name: "Butterscotch",      image: "assets/img/slice/butterscotch.jpg",      desc: "" },
    { name: "Chocolate",         image: "assets/img/slice/chocolate.jpg",         desc: "" },
    { name: "Choco Almond",      image: "assets/img/slice/choco-almond.jpg",      desc: "" },
    { name: "Death by Chocolate",image: "assets/img/slice/death-by-chocolate.jpg",desc: "" }
  ],

  family: [
    { name: "Malai",             image: "assets/img/family/malai.jpg",             desc: "" },
    { name: "Kesar Pista",       image: "assets/img/family/kesar-pista.jpg",       desc: "" },
    { name: "Kesar Badam",       image: "assets/img/family/kesar-badam.jpg",       desc: "" },
    { name: "Pista",             image: "assets/img/family/pista.jpg",             desc: "" },
    { name: "Gulkand",           image: "assets/img/family/gulkand.jpg",           desc: "" },
    { name: "Paan",              image: "assets/img/family/paan.jpg",              desc: "" },
    { name: "Mango",             image: "assets/img/family/mango.jpg",             desc: "" },
    { name: "Tender Coconut",    image: "assets/img/family/tender-coconut.jpg",    desc: "" },
    { name: "Litchi",            image: "assets/img/family/litchi.jpg",            desc: "" },
    { name: "Strawberry",        image: "assets/img/family/strawberry.jpg",        desc: "" },
    { name: "Blackcurrant",      image: "assets/img/family/blackcurrant.jpg",      desc: "" },
    { name: "Chilli Guava",      image: "assets/img/family/chilli-guava.jpg",      desc: "" },
    { name: "Butterscotch",      image: "assets/img/family/butterscotch.jpg",      desc: "" },
    { name: "Chocolate",         image: "assets/img/family/chocolate.jpg",         desc: "" },
    { name: "Choco Almond",      image: "assets/img/family/choco-almond.jpg",      desc: "" },
    { name: "Death by Chocolate",image: "assets/img/family/death-by-chocolate.jpg",desc: "" }
  ],

  /* ---------- CLIENTS ("Trusted by") ----------
     name : brand name (picture's alt text, or shown as text if there is no logo)
     logo : path to the logo image, or "" to show the name as text.
     Only list brands you have permission to show. */
  clients: [
    { name: "Sheraton Grand Bangalore Hotel at Brigade Gateway", logo: "assets/img/clients/sheraton-grand.jpg" },
    { name: "Hilton Garden Inn Bengaluru Embassy Manyata Business Park", logo: "assets/img/clients/hilton-garden-inn.jpg" },
    { name: "Swiggy Instamart and NOICE", logo: "assets/img/clients/instamart-noice.jpg" },
    { name: "JW Marriott Golfshire Bangalore", logo: "assets/img/clients/jw-marriott-golfshire.jpg" },
    { name: "The Oberoi Bengaluru", logo: "assets/img/clients/the-oberoi-bengaluru.jpg" },
    { name: "Courtyard by Marriott Bengaluru Hebbal", logo: "assets/img/clients/courtyard-hebbal.jpg" }
  ],

  /* Coming soon — protein kulfis. Set image to a photo path when you have one. */
  protein: [
    { name: "Malai Protein Kulfi",       image: "assets/img/stick/malai.jpg" },
    { name: "Kesar Pista Protein Kulfi", image: "assets/img/stick/kesar-pista.jpg" },
    { name: "Chocolate Protein Kulfi",   image: "assets/img/stick/chocolate.jpg" }
  ],

  /* ---------- 3. STORES ----------
     Add one block per outlet:
       { name: "Kulfi Shulfi – Indiranagar",
         area: "Indiranagar",
         address: "Full address here",
         mapsUrl: "https://maps.google.com/...",   <- the Google Maps link
         lat: 12.9719, lng: 77.6412 }              <- OPTIONAL: add to show the store on the interactive map
     Leave the list empty to show the "stores coming online" message. */
  stores: [
    { area: "Kaggadaspura", address: "0B, Geetanjali, 8th Cross, Kaggadasapura Main Road, CV Raman Nagar, Bangalore, Karnataka 560093", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+%26+Ice+Creams&stick=H4sIAAAAAAAA_-NgU1IxqDBOSkw1NExLs7A0MzAwNTa0MqhItUxLS05LtrAwNUhNS0laxKrkXZqTlqkQnAGmdBXA3GIFNQXP5FQF56LUxNxiAH6AXlhNAAAA&hl=en&mat=CYA1ahQKf335ElcB88OiL-W_-A5RkNRZN3V-ZG4YLhYB-RAb886I6aCKvtUhnOsxH8WNwSYLaHbO0OIMjD1BUUqWyMR0FBvEjVxAmFhdx9tNdz4IeDXvxIqHxB0KxEGIhEY&authuser=0&ved=1t:350944" },
    { area: "HSR", address: "20th Cross Road, 1158, 5th Main Road, South Inn, Near 3M Car Care, 7th Sector, HSR Layout, Bengaluru, Karnataka 560102", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+and+Ice+Creams&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1NLE0Sk0zSEszszS1MqgwMrSwTE6zTDQ1MjFNNkgyW8Sq4l2ak5apEJwBpnQVwNxihcS8FAXP5FQF56LUxNxiAJS-54NQAAAA&hl=en&mat=CV_kmIk9YWYmElcB88OiL1diZp8ZIwpcRDochdKRVUhSHCWX1qb7j6JPdPaTu_bqKm-s8NDk2eg7tfRTK3qYMKzVvxaZcO8h8Oe2sa9lI3I_VrYwfq_3a7IuFlWeTRrDpQA&authuser=0&ved=1t:350944" },
    { area: "JP Nagar", address: "21, 24th Main Road, Next to Kidzon, Kotak Mahindra Bank Building, JP Nagar 6th Phase, Bangalore, Karnataka 560078", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+%26+Ice+Creams&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1NE1NS01NTDZIS0uzMqhITTU1TTIwSzRPtQDKmhktYlXyLs1Jy1QIzgBTugpgbrGCmoJncqqCc1FqYm4xAKkDgW9OAAAA&hl=en&mat=CaknqYzs9aQTElYB88OiLy3w6Y5L3iM43LhEEJFWEJXiYFcFQu04FLQNHhwV8IxGMaO8TkOE0Xg3v809y1d0N43lU8tYNAgtaJujPlcFIREgnbq3nagRucyrhlN1Qx4AIQ&authuser=0&ved=1t:350944" },
    { area: "Mathikere", address: "1st Phase, No. 19, 8/2, Mathikere Main Rd, Gokula 1st Stage, Bengaluru, Karnataka 560054", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1TjEyMrI0TzIxt0yzMqhISTZIMkpONk1MMbZMMTMzXcTK412ak5apEJwBogA4MovMOAAAAA&hl=en&mat=Ce1q4qoP-neIElcB88OiL96BS5-ApYdsQBf-tCoPzut9W1GerWDTzf-DArvPl2VNJthCrrigRmHnPLPKLfsyVsdkpyT-7JHVjzx2CvUrigHn_7kMtKh248z-3QnsisbcE4Q&authuser=0&ved=1t:350944" },
    { area: "Indiranagar", address: "No 556, HAL Stage 3, Jeevan Bima Nagar Road, Indira Nagar, Bengaluru, Karnataka 560075", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1NE1LMU1LNUuzMLa0MqgwS0yyMDJJSrJMNTayTLIwXsTK412ak5apEJwBogBqCZXfOAAAAA&hl=en&mat=CXMs7yl866uPElYB88OiL_ENqcWXppmQ_HLFM3OHQ7GwBCjMKq56KrR5DaScG151Wqyp8KpM9AhRyYherZ2vBd3cs7afcNXFCt2HakNuVjeHliV7GD6xXthEsq-B8bo03g&authuser=0&ved=1t:350944" },
    { area: "Sarjapur Main Road", address: "PEB Structure G+2, Sarjapur Main Rd, opp. to Westside, Doddakannelli, Bengaluru, Karnataka 560035", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1NE5JSTMwMTIwsDC1MqhIMjczSzWyME1NS0w0NzIwWcTK412ak5apEJwBogBOq9UROAAAAA&hl=en&mat=CfODqtu855fJElYB88OiL_gsCSSq-_Tsk9HyHiih6AEwPUR4c6wEoT1qKs9hjx8GuPRWep4qlGdTaSFiLnJELDdkJIaoTFu0c4nzi-31IUaJ43JFx07bqj2HN8kKoWj4bA&authuser=0&ved=1t:350944" },
    { area: "Marathahalli", address: "Raja Ikon Building, Outer Ring Rd, next to Meghana Biryani and Coffee Day, Kasavanahalli Village, Marathahalli, Bengaluru, Karnataka 560037", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1NDZPTUxLsUwzTLO0MqgwMjUySzNPNLQ0MTNLNTE2WMTK412ak5apEJwBogC5RoGXOAAAAA&hl=en&mat=Cc9BkrkFcq6OElcB88OiL5X34ZuATckW4rIsVJcQD1Qp4e0AU7pW0FXOL5EWWyIPv9D1u6AKbblYHRp6o9F6SIERUB4H6DujT9LXKk9-VXvzC6QhJLFo6BFIxCYuUv06PDQ&authuser=0&ved=1t:350944" },
    { area: "Banashankari", address: "434, 50 Feet Main Rd, near Karnataka Bank, 1st Block, Dasarhalli, Srinagar, Banashankari, Bangalore, Karnataka 560050", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+%26+Ice+Cream&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1TjMwMDKwMLZINUyyMqgwtTBMTjFLSkuxSDNOMjNLWsSq6F2ak5apEJwBpnQVwNxiBTUFz-RUBeei1MRcAKovWdhNAAAA&hl=en&mat=CRsBSoJeCWTtElcB88OiL9_bR_TBCTX4PsJiseMjlKMRvf6wCSJUpm3kmBULQNu2mGZ8PCesjvhNmptkr5fx-P7vzgbVHWDXo1lN7OCH2fEqFC_4ZTWN5laRxAHfw40xPi4&authuser=0&ved=1t:350944" },
    { area: "Dommasandra", address: "Amity Mart, Dommasandra, Chambenahalli, Karnataka 562125", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+%26+Ice+Cream&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1N060MDAzMzRMs0yxMqhITjEzSjE0NzYyTEtOMzA0WcSq6F2ak5apEJwBpnQVwNxiBTUFz-RUBeei1MRcAOzaeetNAAAA&hl=en&mat=CQNppJBIc1Q2ElYB88OiL0gcDdUXERzI_153mQtI43pHA7somqOCrZYWeEw73cbfJmxjJtZnRvhWJcg-28kQc-BgQwcc_VaXWPZSMaeiw55P50JRbelWifUPgNq6BPT5VQ&authuser=0&ved=1t:350944" },
    { area: "Whitefield", address: "XP9R+P58, Borewell Rd, Palm Meadows, Dodsworth Layout, Whitefield, Bengaluru, Karnataka 560066", mapsUrl: "https://www.google.com/maps?q=XP9R+P58+Kulfi+Sulfi,+Borewell+Rd,+Palm+Meadows,+Dodsworth+Layout,+Whitefield,+Bengaluru,+Karnataka+560066&ftid=0x3bae1300606b3d59:0x98612c9010e35bd5" },
    { area: "Horamavu", address: "Lakshmi Narayan Complex, 77, Kalkere Main Rd, near BBMP office, Horamavu, Bengaluru, Karnataka 560016", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+%26+Ice+Creams&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1NLRINEpJNDFNMkyyAgmZmRmnJRoYJBmZpSWZmy5iVfIuzUnLVAjOAFO6CmBusYKagmdyqoJzUWpibjEA0YufkE4AAAA&hl=en&mat=CaXyzV3iuvoZElYB88OiLy-zy_xCkErXdpAFeZu07kVeMoP8TqFhOdBXOT-3rvadxvaIbIBHftRY4xs2g5dwMHnFtAsULbVN-oNYSat60PrqJlJswYs5l2LwrdULHJtjow&authuser=0&ved=1t:350944" },
    { area: "Seegehalli", address: "46/1 Ground Floor, Segehalli Main Road, Manjunatha Nagar, Bengaluru, Karnataka 560049", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+%26+Ice+Creams&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1NLRMNE01NjMAMq0MKgyTzM1Mk1KNTSxMjEzMzE0WsSp5l-akZSoEZ4ApXQUwt1hBTcEzOVXBuSg1MbcYAL3n1jZOAAAA&hl=en&mat=Ce9gTaWRZ56KElcB88OiL7u3B9nrIyFIyvRW-sR-26caZS_ggTTo_YIa7Dwez_dwkfh430Prrdm7LGasFy3MComnySWVgGtfLDchQ88pl7dBfQtJYEJnoRzzgKVP0tjv7vY&authuser=0&ved=1t:350944" },
    { area: "RR Nagar", address: "WGG9+85C, Remco Bhel Layout, Kenchenhalli, Rajarajeshwari Nagar, Bengaluru, Karnataka 560098", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1TkuzNEtNTjEwNjS2MqgwM04zTDZMNDE0NbUwsDRIXMTK412ak5apEJwBogDRZrvtOAAAAA&hl=en&mat=Ce9DRCDNrdmCElcB88OiLxUzcWKAkIVxuM-lBolUDjTeoQIr9tb3-U2MsF0QxKGI98nuQX0cDQ4mEdOMiq_Q_ldG6W8m3TYB8nBI7Oj__Y4ZxqUmISK_EeHomvyl9ack-0Y&authuser=0&ved=1t:350944" },
    { area: "Belegere", address: "Shop No. 10, Sri Sanjeev Reddy Complex, Belegere Main Road, Opposite Disha Windsor Garden, Bangalore, Karnataka 560087", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+%26+Ice+Cream&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1NDYzNTVJNDRKNE6yMqiwMDEztEgzMbU0SEo0Sja2WMSq6F2ak5apEJwBpnQVwNxiBTUFz-RUBeei1MRcAGPk2TZNAAAA&hl=en&mat=CZ1uj25jc-KTElcB88OiL3z7QlY4f1tJmRpjAy3Zos9f711JFRoPrfcR3eMx9OfmuL3tvb_uO3hf03F6r6_Xys6xl_LihpPmshSQdpgo9inBJGHT6L_quFWm5Zl9bSAKmjE&authuser=0&ved=1t:350944" },
    { area: "Hosa Road", address: "# 47/2 'Sri Heights', Hosa Rd, Begur Hobli, Akshaya Layout, Raysandra, Bengaluru, Karnataka 560100", mapsUrl: "https://www.google.com/search?q=Kulfi+Shulfi+-+Kulfis+%26+Ice+Cream&stick=H4sIAAAAAAAA_-NgU1I1qDBOSkw1S0k0TzQzN0lONTG3MqgwM7Y0SLZINjAySjFLNEwxW8Sq6F2ak5apEJwBpnQVwNxiBTUFz-RUBeei1MRcADfdlLZNAAAA&hl=en&mat=CRtzaKIXzL_bElcB88OiL4rUgo7JgFuIh4kc872eKd7UWz7n8nW0AG17iI1cjiAtsZvAX0Y1RsA2METaxhCnTBdd88HUaSocF3O5E0uPvsT88xQjKxt6bjfNxGTpRAA7_Ic&authuser=0&ved=1t:350944" },
  ],

  /* ---------- 4. JOB OPENINGS ----------
     { title: "Production Associate", location: "Bengaluru", type: "Full-time",
       description: "A line or two about the role.",
       applyEmail: "" }       <- optional
     Leave empty to show "no open positions right now". */
  jobs: [
    // { title: "", location: "", type: "", description: "" },
  ]
};
