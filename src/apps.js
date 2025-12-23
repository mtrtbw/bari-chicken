// alpine data
document.addEventListener("alpine:init", () => {
  Alpine.data("products", () => ({
    items: [
      {
        id: 1,
        name: "Paket Ora Sepele",
        img: "Paket Ora Sepele.png",
        price: 15000,
        desc: 'Nasi Daun Jeruk, Ayam Boneless, Saos , Bayem Crispy.'
      },
      {
        id: 2,
        name: "Paket Barmie",
        img: "Paket Barmie.png",
        price: 17000,
        desc: 'Nasi Creamy, Ayam Boneless, Saos, Bayem Crispy.'
      },
      {
        id: 3,
        name: "Paket Nyante",
        img: "Paket Nyante.png",
        price: 10000,
        desc: 'Nasi Daun Jeruk, Telur Kribo, Saos Bayem Crispy.'
      },
      {
        id: 4,
        name: "Tambahan Aneka Saos",
        img: "saus.png",
        price: 3000,
        desc: 'Saos Magma, Saos Chss, Saos Gulai.'
      },
      {
        id: 5,
        name: "Tambahan Nasi dan Jeruk",
        img: "nasi.jpeg",
        price: 5000,
        desc: 'Nasi + ayam crispy bagian dada, saus special Bari, dan es teh manis.'
      },
      {
        id: 6,
        name: "Telor Kribo",
        img: "telur kribo.jpg",
        price: 6000,
        desc: 'Nasi + ayam crispy bagian dada, saus special Bari, dan es teh manis.'
      },
      {
        id: 7,
        name: "Es Teh",
        img: "Es Teh.jpeg",
        price: 5000,
        desc: 'Nasi + ayam crispy bagian dada, saus special Bari, dan es teh manis.'
      },
      {
        id: 8,
        name: "Nutrisari",
        img: "Nutrisari.png",
        price: 4000,
        desc: 'Nasi + ayam crispy bagian dada, saus special Bari, dan es teh manis.'
      },
    ],

    // ====== STATE MODAL DETAIL ======
    showDetail: false,
    selectedItem: null,

    openDetail(item) {
      this.selectedItem = item;
      this.showDetail = true;
      // supaya body tidak bisa di-scroll ketika modal terbuka
      document.body.classList.add("no-scroll");
    },

    closeDetail() {
      this.showDetail = false;
      this.selectedItem = null;
      document.body.classList.remove("no-scroll");
    },
    // ====== END STATE MODAL DETAIL ======
  }));

  Alpine.store("cart", {
    items: [],
    total: 0,
    quantity: 0,
    // add untuk menambahkan jumlah barang dicart
    add(newItem) {
      // cek apakah ada barang yang sama dicart
      const cartItem = this.items.find((item) => item.id === newItem.id);

      // jika belum ada/cart masih kosong
      if (!cartItem) {
        this.items.push({ ...newItem, quantity: 1, total: newItem.price });
        this.quantity++; //menghitung quantity dari keseluruhan barang dicart
        this.total += newItem.price;
      } else {
        // jika barang sudah ada, cek apakah barang beda atau sudah sama dengan yang ada dicart
        this.items = this.items.map((item) => {
          // jika barang berbeda
          if (item.id !== newItem.id) {
            return item;
          } else {
            // jika barang sudah ada, tambah quantity dan totalnya
            item.quantity++;
            item.total = item.price * item.quantity; //menghitung total sebuah item
            this.quantity++;
            this.total += item.price;
            return item;
          }
        });
      }
    },
    remove(id) {
      // remove untuk menghapus jumlah barang dicart
      const cartItem = this.items.find((item) => item.id === id);
      if (!cartItem) return;

      // jika barang lebih dari 1
      if (cartItem.quantity > 1) {
        this.items = this.items.map((item) => {
          if (item.id !== id) {
            return item;
          } else {
            item.quantity--;
            item.total = item.price * item.quantity;
            this.quantity--;
            this.total -= item.price;
            return item;
          }
        });
      } else if (cartItem.quantity === 1) {
        // jika barang sisa 1
        this.items = this.items.filter((item) => item.id !== id);
        this.quantity--;
        this.total -= cartItem.price;
      }
    },
  });
});

// =====================
// FORM VALIDATION & WA
// =====================

// pakai class & id sekaligus, tapi cukup salah satu
const checkoutButton =
  document.querySelector(".checkout-button") ||
  document.querySelector("#checkout-button");
const form = document.querySelector("#checkoutForm");

if (checkoutButton && form) {
  checkoutButton.disabled = true;
  checkoutButton.classList.add("disabled");

  // form validation
  form.addEventListener("keyup", function () {
    let allFilled = true;

    for (let i = 0; i < form.elements.length; i++) {
      const el = form.elements[i];

      // lewati hidden dan button
      if (
        el.type === "hidden" ||
        el.type === "submit" ||
        el.type === "button" ||
        el.tagName === "BUTTON"
      ) {
        continue;
      }

      if (el.value.trim().length === 0) {
        allFilled = false;
        break;
      }
    }

    if (allFilled) {
      checkoutButton.disabled = false;
      checkoutButton.classList.remove("disabled");
    } else {
      checkoutButton.disabled = true;
      checkoutButton.classList.add("disabled");
    }
  });

  // kirim data ketika tombol checkout diklik
  checkoutButton.addEventListener("click", function (e) {
    e.preventDefault();

    // sinkronkan data cart ke form (hidden input)
    const itemsInput = form.querySelector('input[name="items"]');
    // HTML kamu sekarang pakai name="tottal" (typo), jadi kita handle dua-duanya:
    const totalInput =
      form.querySelector('input[name="total"]') ||
      form.querySelector('input[name="tottal"]');

    if (itemsInput) {
      itemsInput.value = JSON.stringify(Alpine.store("cart").items);
    }
    if (totalInput) {
      totalInput.value = Alpine.store("cart").total;
    }

    const formData = new FormData(form);
    const data = new URLSearchParams(formData);
    const objData = Object.fromEntries(data);
    const message = formatMessage(objData);

    window.open(
      "http://wa.me/6281394581809?text=" + encodeURIComponent(message)
    );
  });
}

// sebuah fungsi format pesan ke whatsapp
const formatMessage = (obj) => {
  let items = [];
  try {
    items = JSON.parse(obj.items || "[]");
  } catch (e) {
    items = [];
  }

  // nama pembeli dari form
  const customerName = obj.name || obj.nama || "";

  // 🔥 nomor meja diambil dari field form
  // sesuai HTML kamu: name="Phone"
  const tableNumber =
    obj.meja || // kalau nanti diganti name="meja"
    obj.nomor_meja || // kalau pakai name="nomor_meja"
    obj.nomer_meja || // kalau pakai name="nomer_meja"
    obj.no_meja || // kalau pakai name="no_meja"
    obj.noMeja || // kalau pakai name="noMeja"
    obj.table || // kalau pakai name="table"
    obj.Phone || // ⬅️ INI yang cocok dengan HTML kamu sekarang
    obj.phone || // cadangan kalau nanti ganti name="phone"
    obj.email || // sisa fallback lama
    "";

  // TOTAL dihitung dari item.total di dalam items
  const totalNumber = items.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0
  );

  return `Data Pembeli
    Nama: ${customerName}
    Nomor Meja: ${tableNumber}
    Catatan: ${customerName}
Data Pesanan
    ${items
      .map(
        (item) => `${item.name} (${item.quantity} x ${rupiah(item.total)}) \n`
      )
      .join("")}   
TOTAL: ${rupiah(totalNumber)}
Terima Kasih.`;
};

// konversi ke rupiah di website Intl.numberformat
const rupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0, //agar tidak ada ,00 dibelakang
  }).format(number);
};
