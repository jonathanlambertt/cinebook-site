import { SUPPORT_EMAIL } from "../components/Footer.tsx";
import { H2, LegalPage, Ul } from "../components/LegalPage.tsx";

export function Terms() {
	return (
		<LegalPage title="Terms of Service" updated="December 11, 2026">
			<p>
				These terms are an agreement between you and Augment Software, LLC
				("we", "us") about your use of the Cinebook app and website
				(cinebook.app). By creating an account or using Cinebook, you agree to
				them. If you don't agree, please don't use it. Our{" "}
				<a className="underline" href="/privacy">
					Privacy Policy
				</a>{" "}
				explains how we handle your information.
			</p>

			<H2>Who can use Cinebook</H2>
			<p>
				You must be 13 or older. If the law where you live sets an older age for
				using a service like this, you must meet it.
			</p>

			<H2>Your account</H2>
			<p>
				Give accurate information when you sign up and keep your password safe.
				You're responsible for what happens with your account. Tell us at{" "}
				<a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
					{SUPPORT_EMAIL}
				</a>{" "}
				if you think someone else is using it.
			</p>

			<H2>Your content</H2>
			<p>
				Your logs, ratings, reviews, profile and anything else you post ("your
				content") stay yours. To run Cinebook, you give us a worldwide,
				non-exclusive, royalty-free license to store, display and share your
				content with other people on the service, as you've chosen to by using
				it. This license ends when you delete your content or your account,
				except for copies in backups for a short time. You promise that you have
				the right to post your content and that it follows these terms.
			</p>

			<H2>Rules</H2>
			<p>
				There is no tolerance on Cinebook for objectionable content or abusive
				users. Don't use Cinebook to:
			</p>
			<Ul>
				<li>break the law or anyone's rights;</li>
				<li>
					post content that is hateful, harassing, threatening, sexually
					explicit or violent, or that targets someone for who they are;
				</li>
				<li>
					impersonate another person, or mislead people about who you are;
				</li>
				<li>
					send spam, or post advertising or links that aren't related to movies;
				</li>
				<li>
					collect other people's information, or scrape, copy or overload the
					service, or try to get into accounts or systems that aren't yours;
				</li>
				<li>
					do anything that harms Cinebook, other people, or the way the service
					works.
				</li>
			</Ul>

			<H2>Reporting, blocking and enforcement</H2>
			<p>
				If someone breaks these rules, report them from their profile in the app
				(the ••• button, then Report), or email us at{" "}
				<a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
					{SUPPORT_EMAIL}
				</a>{" "}
				and tell us who and what. You can also block anyone from the same menu,
				which hides the two of you from each other. Our{" "}
				<a className="underline" href="/support">
					Support
				</a>{" "}
				page explains both.
			</p>
			<p>
				We review reports within 24 hours. When content or an account breaks
				these terms, we remove the content and may suspend or close the account
				of whoever posted it, without notice when we need to act quickly. We may
				also act on things we find ourselves, but we don't promise to review
				everything people post.
			</p>

			<H2>Movie information</H2>
			<p>
				Movie information and images in Cinebook come from TMDB. This product
				uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise
				approved by TMDB. Movie titles, posters and other images belong to their
				owners.
			</p>

			<H2>Our rights</H2>
			<p>
				Cinebook, its name, logo, design and software belong to us or our
				licensors. We give you a personal, limited, non-transferable license to
				use the app for its intended purpose. Please don't copy, modify, reverse
				engineer or resell it.
			</p>

			<H2>Ending your use</H2>
			<p>
				You can stop using Cinebook at any time, and you can delete your account
				in the app under Settings. We may suspend or end your access if you
				break these terms or if we stop offering the service. Sections that by
				their nature should continue after that, such as the limits on our
				liability, still apply.
			</p>

			<H2>No guarantees</H2>
			<p>
				Cinebook is provided "as is" and "as available". We don't promise that
				it will always work, be free of errors or be available without
				interruption, or that movie information or other people's content is
				accurate. We're still building Cinebook, and features may change or be
				removed.
			</p>

			<H2>Limit of our liability</H2>
			<p>
				To the most the law allows, we aren't liable for indirect, incidental,
				special or consequential losses, or for lost profits or data, arising
				from your use of Cinebook. Our total liability to you for any claim is
				limited to US$100. Some places don't allow these limits, so they may not
				apply to you fully.
			</p>

			<H2>Apple</H2>
			<p>
				If you get Cinebook from the Apple App Store, these terms are between
				you and us, not Apple. Apple has no duty to support the app. Apple and
				its subsidiaries are third-party beneficiaries of these terms and may
				enforce them against you.
			</p>

			<H2>Governing law</H2>
			<p>
				These terms are governed by the laws of the State of Washington, without
				regard to its conflict-of-laws rules. Disputes will be brought in the
				state or federal courts located in Washington, and you and we agree to
				their jurisdiction, unless the law where you live requires otherwise.
			</p>

			<H2>Changes to these terms</H2>
			<p>
				We may update these terms. We'll post the new version here and change
				the date at the top. If you keep using Cinebook after a change takes
				effect, you accept the new terms.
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
