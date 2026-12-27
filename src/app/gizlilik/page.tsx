import type { Metadata } from 'next';
import { analyticsEnabled } from '../analytics';
import LegalPage from '../Components/LegalPage';

export const metadata: Metadata = {
	title: 'Aydınlatma metni | Bora Özkoç',
	description: 'boraozkoc.com hangi verileri, neden işler ve tercihinizi nasıl değiştirirsiniz.',
	alternates: { canonical: '/gizlilik', languages: { en: '/privacy', tr: '/gizlilik' } }
};

export default function Gizlilik() {
	return (
		<LegalPage
			lang="tr"
			title="Aydınlatma metni"
			updated="Son güncelleme: 27 Aralık 2026"
			home="Siteye dön"
			other={{ href: '/privacy', label: 'English', lang: 'en' }}
		>
			<p>
				Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (KVKK) 10. maddesi uyarınca
				hazırlanmıştır. Veri sorumlusu, bu kişisel web sitesinin sahibi Bora Özkoç’tur. E-posta
				adresim sayfanın altındadır.
			</p>

			{analyticsEnabled && (
				<>
					<h2>Ziyaret istatistikleri, yalnızca kabul ederseniz</h2>
					<p>
						Kabul ederseniz Google Analytics yüklenir ve adı _ga ile başlayan çerezler kullanır.
						Açtığınız sayfalar, tıkladığınız bağlantı ve düğmeler, yaklaşık konumunuz, tarayıcı ve
						cihaz türünüz ile siteye nereden geldiğiniz kaydedilir. Tarayıcınız bağlanırken IP
						adresinizi de Google’a iletir. Bu verileri sitenin hangi bölümlerinin işe yaradığını
						görmek için kullanıyorum. Toplam sayıları ve ziyaretleri görürüm, adınızı görmem. Reklam
						özellikleri kapalıdır.
					</p>
					<p>
						Hukuki sebep açık rızanızdır (KVKK madde 5/1, GDPR madde 6/1-a). Reddederseniz Google
						Analytics hiç yüklenmez. Çerezler en fazla 180 gün, Google Analytics’teki ziyaretçi
						düzeyindeki veriler iki ay saklanır.
					</p>
				</>
			)}

			<h2>Sitenin çalışması için gerekenler</h2>
			<p>
				Site Vercel üzerinde barınır. Vercel, sayfayı size ulaştırmak ve hizmeti güvende tutmak için
				IP adresi ve tarayıcı türü gibi teknik verileri işler. Vercel Speed Insights sayfaların ne
				kadar hızlı açıldığını ölçer. Vercel’in açıklamasına göre bu ölçümler anonimdir ve bir
				ziyaretçiyle ya da IP adresiyle ilişkilendirilmez. Hukuki sebep, çalışan ve güvenli bir site
				sunmaya yönelik meşru menfaatimdir (KVKK madde 5/2-f, GDPR madde 6/1-f).
			</p>
			{analyticsEnabled && (
				<p>
					Tarayıcınız, her ziyarette yeniden sormamam için çerez sorusuna verdiğiniz yanıtı bir yıl
					hatırlar.
				</p>
			)}

			<h2>Bana yazarsanız</h2>
			<p>
				E-posta adresinizi ve mesajınızı yalnızca size yanıt vermek için kullanır, yazışmanın
				gerektirdiği süre boyunca saklarım. Hukuki sebep, yanıt vermeye yönelik meşru menfaatimdir.
			</p>

			<h2>Verilerin toplanması ve aktarılması</h2>
			<p>
				Veriler, siteyi kullanırken elektronik ortamda otomatik yollarla ya da bana yazdığınızda
				e-posta ile toplanır.{' '}
				{analyticsEnabled
					? 'Google ve Vercel bu verileri benim adıma işler. İkisi de verileri Amerika Birleşik Devletleri dahil yurt dışında işleyebilir.'
					: 'Vercel teknik verileri benim adıma işler ve Amerika Birleşik Devletleri dahil yurt dışında işleyebilir.'}{' '}
				Verileri satmam ve reklam verenlerle paylaşmam.
			</p>

			<h2>Haklarınız</h2>
			<p>
				KVKK’nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme,
				işlenme amacını ve kimlere aktarıldığını öğrenme, düzeltilmesini veya silinmesini isteme, bu
				işlemlerin aktarılan kişilere bildirilmesini isteme, otomatik analiz sonucu aleyhinize çıkan
				bir sonuca itiraz etme ve zararınızın giderilmesini isteme haklarına sahipsiniz.
			</p>
			<p>
				Bunun için bana e-posta gönderebilirsiniz.{' '}
				{analyticsEnabled &&
					'Rızanızı sayfanın altındaki “Cookie settings” düğmesiyle istediğiniz an geri alabilirsiniz. '}{' '}
				Yanıtımı yetersiz bulursanız Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz.
			</p>
		</LegalPage>
	);
}
