import { SUPPORT_EMAIL } from "../components/Footer.tsx";
import { H2, LegalPage } from "../components/LegalPage.tsx";

/**
 * Help with the app, and the App Store's Support URL. Keep its steps true to
 * the app's screens.
 */
export function Support() {
	return (
		<LegalPage title="Support">
			<p>
				Questions, problems or feedback? Email us at{" "}
				<a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
					{SUPPORT_EMAIL}
				</a>
				, or use Contact us in the app's Settings, and we'll get back to you as
				soon as we can.
			</p>

			<H2>Report someone</H2>
			<p>
				If someone's name, username or bio is abusive, hateful, sexual, spam or
				pretends to be someone else, open their profile, tap the ••• button at
				the top and choose Report. Pick a reason and add anything else we should
				know. We review every report within 24 hours, and the person you report
				isn't told it was you. You can also email us.
			</p>

			<H2>Block someone</H2>
			<p>
				Open their profile, tap the ••• button and choose Block. You and they
				won't be able to find each other, see each other's profiles or activity,
				or follow each other, and any follows between you are removed. They
				aren't told. To unblock someone, go to Settings, then Blocked accounts.
			</p>

			<H2>Delete your account</H2>
			<p>
				Open Settings in the app and choose Delete account. That deletes your
				account and everything in it, including your profile, logs, ratings,
				watchlist and follows, and it can't be undone. Our{" "}
				<a className="underline" href="/privacy">
					Privacy Policy
				</a>{" "}
				explains what happens to your information.
			</p>

			<H2>Trouble signing in</H2>
			<p>
				You can sign in with your email or your username. If you signed up with
				Apple, use Continue with Apple. If you've forgotten your password, email
				us from the address on your account and we'll help you get back in.
			</p>

			<H2>Find friends</H2>
			<p>
				To see which of your contacts are on Cinebook, open the Activity tab,
				tap the Find people button at the top, then Find friends from contacts.
				Only a scrambled form of their email addresses leaves your phone. To
				invite someone who isn't on Cinebook yet, tap Invite beside their name
				to text them your profile link. If you'd rather people who have your
				email in their contacts couldn't find you, go to Settings and turn off
				Let contacts find me.
			</p>

			<H2>Notifications</H2>
			<p>
				Cinebook can tell you when someone follows you. To turn notifications on
				or off, go to Settings in the app, then Push notifications.
			</p>
		</LegalPage>
	);
}
