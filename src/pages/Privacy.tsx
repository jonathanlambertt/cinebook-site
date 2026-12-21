import { SUPPORT_EMAIL } from "../components/Footer.tsx";
import { H2, LegalPage, Ul } from "../components/LegalPage.tsx";

export function Privacy() {
	return (
		<LegalPage title="Privacy Policy" updated="December 20, 2026">
			<p>
				Cinebook is a social movie diary, made and run by Augment Software, LLC
				("we", "us"). This policy explains what we collect when you use the
				Cinebook app or this website (cinebook.app), what we do with it, and the
				choices you have.
			</p>

			<H2>What we collect</H2>
			<Ul>
				<li>
					<strong>Your account.</strong> Your email address, a password (which
					our sign-in provider stores in scrambled form, so we can't read it),
					and a display name. If you use Sign in with Apple, we get the email
					address Apple gives us, which may be Apple's private relay address,
					and the first time you sign in, your name if you share it.
				</li>
				<li>
					<strong>Your profile.</strong> Your username and short bio, if you add
					them.
				</li>
				<li>
					<strong>What you do in the app.</strong> The movies you log, with the
					date you watched them, your rating, whether it was a rewatch and any
					review you write; your ratings; your watchlist; and who you follow and
					who follows you.
				</li>
				<li>
					<strong>Reports and blocks.</strong> If you report someone, we keep
					who you reported, the reason you chose, anything you wrote, and that
					the report came from you, so we can review it. If you block someone,
					we keep that you blocked them.
				</li>
				<li>
					<strong>Who invited you.</strong> If you open someone's profile link
					and then create an account, we record that they invited you.
				</li>
				<li>
					<strong>Your contacts, if you choose.</strong> If you use Find friends
					from contacts and allow access, the app reads the names, email
					addresses and phone numbers in your phone's contacts. It sends our
					server only a scrambled form (a SHA-256 hash) of each email address,
					which we compare with the email addresses of Cinebook accounts to show
					you which of your contacts are on Cinebook. We don't keep what it
					sends. Names and phone numbers never leave your phone: a phone number
					is used only to open a text message inviting that person, which you
					send yourself from your phone's messaging app.
				</li>
				<li>
					<strong>Push notifications.</strong> If you turn on notifications, we
					keep a token for your device, which lets us send it notifications,
					such as when someone follows you. We delete it when you sign out or
					delete your account.
				</li>
				<li>
					<strong>Usage information.</strong> We use Mixpanel, an analytics
					service, to see how the app is used. It receives a random user ID (a
					random device ID before you sign in), and events such as opening the
					app, the screens you view, the movies you view, log, rate or add to
					your watchlist, with each movie's ID and title, and when you report
					(with the reason you chose), block or unblock someone. If you use Find
					friends from contacts, it receives whether you allowed access, how
					many contacts you have, how many of them are on Cinebook, and when you
					invite one, but never who they are. It also receives your device type,
					operating system and app version, and may work out roughly where you
					are, such as your country, from your IP address. We never send your
					email, name, search text, reviews, contacts or what you write in a
					report to Mixpanel.
				</li>
				<li>
					<strong>Movie searches.</strong> What you type to search for a movie
					is sent to our server, and on to TMDB, to get results. We don't use it
					for analytics.
				</li>
				<li>
					<strong>This website.</strong> The website's host, Vercel, may log
					visitors' IP addresses. The website sets no cookies and has no
					analytics or advertising.
				</li>
			</Ul>

			<H2>How we use it</H2>
			<p>
				To run the app and your account, to show your activity to other people
				as described below, to keep the service secure, to understand and
				improve how Cinebook is used, and to answer you when you contact us. We
				don't sell your personal information, we don't show ads, and we don't
				track you across other companies' apps or websites. Because we don't
				track you across them, we don't respond differently to "Do Not Track"
				signals from your browser.
			</p>

			<H2>What other people see</H2>
			<p>
				Cinebook is social. Your display name, username, bio, logged movies,
				ratings, reviews, watchlist, and who you follow and who follows you can
				be seen by other people who are signed in to Cinebook. People who aren't
				signed in can't see them, with one exception: once you choose a
				username, anyone with your profile link (cinebook.app/@username) can see
				your display name and username, on this website and in the link's
				preview when it's shared. If you join through someone's profile link,
				they're told that you joined. Unless you turn off Let contacts find me
				in Settings, someone who has your email address in their phone's
				contacts can find your profile through Find friends from contacts. If
				you block someone, or they block you, neither of you can see the other's
				profile or activity. Nobody is told that they were blocked or reported,
				or who reported them. Don't put anything in your profile or reviews that
				you want to keep private.
			</p>

			<H2>Who we share it with</H2>
			<p>
				We use these companies to run Cinebook, and they handle your information
				only to provide their service to us:
			</p>
			<Ul>
				<li>Supabase: our database, sign-in and server hosting.</li>
				<li>Mixpanel: usage analytics.</li>
				<li>
					TMDB: the movie information and images, and your movie searches.
				</li>
				<li>
					Expo: delivering push notifications, with Apple's push notification
					service.
				</li>
				<li>Apple: Sign in with Apple, if you use it.</li>
				<li>Vercel: hosting for this website.</li>
			</Ul>
			<p>
				We may also share information if the law requires it, to protect
				people's safety or our rights, or as part of a sale or merger of our
				business.
			</p>

			<H2>Keeping and deleting your information</H2>
			<p>
				We keep your information while you have an account. To delete your
				account, open Settings in the app and choose Delete account. That
				deletes your account and everything in it, including your profile, logs,
				ratings, watchlist, follows, invites, blocks, push notification tokens
				and the reports you've made, and it can't be undone. If you use Sign in
				with Apple, it also disconnects Cinebook from your Apple ID. Reports
				others made about you are deleted with your account too. Copies in our
				hosting provider's backups are removed on its normal schedule.
			</p>
			<p>
				Usage events in Mixpanel carry only a random ID, so deleting your
				account doesn't remove them. To have them deleted too, email us at{" "}
				<a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
					{SUPPORT_EMAIL}
				</a>
				.
			</p>

			<H2>Your choices and rights</H2>
			<p>
				You can see and edit your profile in the app. You can turn off Let
				contacts find me in Settings, and stop Cinebook reading your contacts at
				any time in your phone's Settings. You can ask us for a copy of your
				information, to correct it, or to delete it, by emailing us. Depending
				on where you live, you may have more rights under your local law, such
				as objecting to how we use your information, and we'll respect them.
				We'll reply within a reasonable time.
			</p>

			<H2>Children</H2>
			<p>
				Cinebook is for people 13 and older. We don't knowingly collect
				information from anyone younger. If you think a child has given us
				information, email us and we'll delete it.
			</p>

			<H2>Where your information is stored</H2>
			<p>
				Our providers may store and process your information in the United
				States and other countries, which may have different privacy laws from
				where you live.
			</p>

			<H2>Security</H2>
			<p>
				We use reasonable measures to protect your information, including
				encrypted connections. No service is completely secure, so we can't
				promise that it will never be accessed without permission.
			</p>

			<H2>Changes to this policy</H2>
			<p>
				If we change this policy, we'll post the new version here and update the
				date at the top. If a change is significant, we'll tell you in the app.
			</p>

			<H2>Contact us</H2>
			<p>
				Augment Software, LLC
				<br />
				<a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
					{SUPPORT_EMAIL}
				</a>
			</p>
		</LegalPage>
	);
}
