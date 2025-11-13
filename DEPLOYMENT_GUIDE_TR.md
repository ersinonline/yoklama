# Projeyi Render Üzerinde Yayınlama Kılavuzu (Türkçe)

Bu kılavuz, yoklama sistemi projesini (hem frontend hem de backend) Render platformunda adım adım nasıl yayınlayacağınızı anlatır.

## Ön Koşullar

1.  **GitHub Hesabı:** Kodunuzun bir GitHub reposunda olması gerekiyor.
2.  **Render Hesabı:** [Render](https://render.com/) web sitesine gidin ve GitHub hesabınızla ücretsiz bir hesap oluşturun.

## Adım 1: Backend Sunucusunu Yayınlama (Web Service)

Backend'imiz sürekli çalışması gereken bir Node.js sunucusu olduğu için, onu Render'da bir **"Web Service"** olarak kuracağız.

1.  **Yeni Servis Oluşturun:**
    *   Render dashboard'unda, **"New +"** düğmesine tıklayın ve **"Web Service"** seçeneğini seçin.
2.  **Repoyu Bağlayın:**
    *   GitHub hesabınızı Render'a bağlayın ve projenizin reposunu seçip **"Connect"** deyin.
3.  **Ayarları Yapılandırın:**
    *   **Name:** Servisinize bir isim verin (örneğin, `yoklama-sistemi-backend`). Bu isim, sunucunuzun URL'sinin bir parçası olacak.
    *   **Root Directory:** `backend` (Bu, Render'a sadece `backend` klasöründeki kodu kullanmasını söyler).
    *   **Environment:** `Node` (Render genellikle bunu otomatik olarak algılar).
    *   **Region:** Size en yakın bölgeyi seçin (örneğin, `Frankfurt`).
    *   **Branch:** `main` veya kodunuzun bulunduğu ana dalı seçin.
    *   **Build Command:** `npm install`
    *   **Start Command:** `npm start`
4.  **Ücretsiz Katmanı Seçin:**
    *   "Instance Type" bölümünde **"Free"** seçeneğini seçtiğinizden emin olun.
5.  **Ortam Değişkenlerini Ekleyin (Çok Önemli):**
    *   "Advanced" bölümüne gidin ve **"Add Environment Variable"** düğmesine tıklayın.
    *   `MONGODB_URI` adında bir değişken oluşturun ve değer olarak MongoDB veritabanınızın (örneğin, MongoDB Atlas'tan aldığınız) gerçek bağlantı adresini yapıştırın.
6.  **Servisi Oluşturun:**
    *   **"Create Web Service"** düğmesine tıklayın. Render, kodunuzu GitHub'dan çekecek, `npm install` komutunu çalıştıracak ve sunucunuzu başlatacaktır. İlk kurulum birkaç dakika sürebilir.
7.  **Backend URL'sini Kopyalayın:**
    *   Dağıtım tamamlandığında, Render size `https://yoklama-sistemi-backend.onrender.com` gibi bir URL verecektir. Bu URL'yi kopyalayın, bir sonraki adımda gerekecek.

## Adım 2: Frontend Uygulamasını Yayınlama (Static Site)

React projemiz, derlendiğinde statik HTML, CSS ve JavaScript dosyaları oluşturur. Bu nedenle, onu Render'da bir **"Static Site"** olarak, yani sunucusuz bir şekilde yayınlayabiliriz. Bu hem çok hızlıdır hem de ücretsiz katmanda cömert limitler sunar.

1.  **Yeni Site Oluşturun:**
    *   Render dashboard'una geri dönün, **"New +"** düğmesine tıklayın ve **"Static Site"** seçeneğini seçin.
2.  **Repoyu Bağlayın:**
    *   Aynı GitHub reposunu seçin ve **"Connect"** deyin.
3.  **Ayarları Yapılandırın:**
    *   **Name:** Sitenize bir isim verin (örneğin, `yoklama-sistemi-frontend`).
    *   **Root Directory:** `frontend`
    *   **Branch:** `main`
    *   **Build Command:** `npm install && npm run build`
    *   **Publish Directory:** `dist` (Vite, derlenmiş dosyaları varsayılan olarak `frontend/dist` klasörüne koyar).
4.  **Ortam Değişkenini Ekleyin (En Önemli Adım):**
    *   "Advanced" bölümüne gidin ve **"Add Environment Variable"** düğmesine tıklayın.
    *   Değişken adı olarak `VITE_API_BASE_URL` girin.
    *   Değer olarak, **Adım 1.7'de kopyaladığınız backend URL'sini** yapıştırın. (Örn: `https://yoklama-sistemi-backend.onrender.com/api`)
5.  **Siteyi Oluşturun:**
    *   **"Create Static Site"** düğmesine tıklayın. Render, frontend kodunu derleyecek ve statik dosyaları dünya çapında hızlı bir CDN'e dağıtacaktır.

## Hepsi Bu Kadar!

Bu adımları tamamladıktan sonra, `yoklama-sistemi-frontend.onrender.com` gibi bir adreste çalışan canlı bir web siteniz olacak. Frontend, backend'e doğru API isteklerini yapacak ve uygulamanız tam olarak çalışacaktır.

GitHub reponuza her yeni kod gönderdiğinizde (push), Render bunu otomatik olarak algılayacak ve hem backend'i hem de frontend'i sizin için yeniden dağıtacaktır (auto-deploy).
