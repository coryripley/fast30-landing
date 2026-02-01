import React from 'react';
import Card from '../components/Card';
import { APP_CONFIG } from '@/config/app-config';

export const legalDisclaimerContent = (
  <>
    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Health and Medical Disclaimer</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        The information provided by FAST30™ ("we," "us," or "our") is for general informational purposes only. All information in the app is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information in the app.
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        The FAST30™ app and all content are provided for informational and educational purposes only and are not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Exercise Safety</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        Before starting any new exercise program, including the {APP_CONFIG.displayName.toLowerCase()} programs offered through FAST30™, you should consult with your physician or other health care professional to determine if it is right for you.
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        Do not start this fitness program if your physician or health care provider advises against it. If you experience faintness, dizziness, pain, or shortness of breath at any time while exercising, you should stop immediately.
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        {APP_CONFIG.displayName} are a compound exercise that requires proper form and technique. Improper form can lead to shoulder, wrist, or lower back injuries. Always warm up before exercising and listen to your body.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Assumption of Risk</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        You acknowledge that you are participating in the activities offered by FAST30™ at your own risk. FAST30™ is not responsible for any injuries or damages you may sustain that result from your use of, or inability to use, the content provided.
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        By using this app, you agree to assume full responsibility for any and all injuries or damages that may occur as a result of your participation in any activity associated with FAST30™.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>No Warranties</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        FAST30™ makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Limitation of Liability</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        In no event shall FAST30™ or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on FAST30™, even if FAST30™ or a FAST30™ authorized representative has been notified orally or in writing of the possibility of such damage.
      </p>
    </Card>
  </>
);

export const privacyPolicyContent = (
  <>
    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Introduction</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        FAST30™ ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application.
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the application.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Information We Collect</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        We may collect information about you in a variety of ways. The information we may collect via the Application includes:
      </p>
      <p className="text-[#A0A0A0] mb-2 leading-relaxed font-semibold">Personal Data</p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        Personally identifiable information, such as your name, email address, and demographic information, that you voluntarily give to us when you register with the Application or when you choose to participate in various activities related to the Application.
      </p>
      <p className="text-[#A0A0A0] mb-2 leading-relaxed font-semibold">Fitness and Health Data</p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        Information about your workouts, including number of {APP_CONFIG.displayName.toLowerCase()} completed, workout dates, progress tracking, and achievement milestones. This data is stored locally on your device.
      </p>
      <p className="text-[#A0A0A0] mb-2 leading-relaxed font-semibold">Usage Data</p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        Information our servers automatically collect when you access the Application, such as your device type, operating system, and app usage patterns.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Use of Your Information</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Application to:
      </p>
      <ul className="text-[#A0A0A0] mb-4 leading-relaxed list-disc list-inside space-y-2">
        <li>Create and manage your account</li>
        <li>Track your workout progress and achievements</li>
        <li>Send you push notifications for workout reminders (if enabled)</li>
        <li>Improve our application and user experience</li>
        <li>Respond to your comments and questions</li>
        <li>Prevent fraudulent transactions and monitor against theft</li>
      </ul>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Disclosure of Your Information</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        We may share information we have collected about you in certain situations. Your information may be disclosed as follows:
      </p>
      <p className="text-[#A0A0A0] mb-2 leading-relaxed font-semibold">By Law or to Protect Rights</p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.
      </p>
      <p className="text-[#A0A0A0] mb-2 leading-relaxed font-semibold">Third-Party Service Providers</p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        We may share your information with third parties that perform services for us or on our behalf, including payment processing, data analysis, email delivery, hosting services, customer service, and marketing assistance.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Data Security</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Contact Us</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        If you have questions or comments about this Privacy Policy, please contact us at: hello@fast30apps.com
      </p>
    </Card>
  </>
);

export const termsOfServiceContent = (
  <>
    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Agreement to Terms</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and FAST30™ ("we," "us" or "our"), concerning your access to and use of the FAST30™ mobile application as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "App").
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        By accessing the App, you agree that you have read, understood, and agree to be bound by all of these Terms of Service. IF YOU DO NOT AGREE WITH ALL OF THESE TERMS OF SERVICE, THEN YOU ARE EXPRESSLY PROHIBITED FROM USING THE APP AND YOU MUST DISCONTINUE USE IMMEDIATELY.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>User Representations</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        By using the App, you represent and warrant that:
      </p>
      <ul className="text-[#A0A0A0] mb-4 leading-relaxed list-disc list-inside space-y-2">
        <li>All registration information you submit will be true, accurate, current, and complete</li>
        <li>You will maintain the accuracy of such information and promptly update such registration information as necessary</li>
        <li>You have the legal capacity and you agree to comply with these Terms of Service</li>
        <li>You are not under the age of 13</li>
        <li>You will not access the App through automated or non-human means</li>
        <li>You will not use the App for any illegal or unauthorized purpose</li>
        <li>Your use of the App will not violate any applicable law or regulation</li>
      </ul>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Prohibited Activities</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        You may not access or use the App for any purpose other than that for which we make the App available. The App may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        As a user of the App, you agree not to:
      </p>
      <ul className="text-[#A0A0A0] mb-4 leading-relaxed list-disc list-inside space-y-2">
        <li>Systematically retrieve data or other content from the App to create or compile a collection, database or directory</li>
        <li>Make any unauthorized use of the App</li>
        <li>Circumvent, disable, or otherwise interfere with security-related features of the App</li>
        <li>Engage in unauthorized framing of or linking to the App</li>
        <li>Trick, defraud, or mislead us and other users</li>
        <li>Interfere with, disrupt, or create an undue burden on the App or the networks or services connected to the App</li>
        <li>Harass, annoy, intimidate, or threaten any of our employees or agents engaged in providing any portion of the App to you</li>
        <li>Copy or adapt the App's software</li>
        <li>Decipher, decompile, disassemble, or reverse engineer any of the software comprising or in any way making up a part of the App</li>
      </ul>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>User Data</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        We will maintain certain data that you transmit to the App for the purpose of managing the performance of the App, as well as data relating to your use of the App. Although we perform regular routine backups of data, you are solely responsible for all data that you transmit or that relates to any activity you have undertaken using the App.
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        You agree that we shall have no liability to you for any loss or corruption of any such data, and you hereby waive any right of action against us arising from any such loss or corruption of such data.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>App Management</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        We reserve the right, but not the obligation, to:
      </p>
      <ul className="text-[#A0A0A0] mb-4 leading-relaxed list-disc list-inside space-y-2">
        <li>Monitor the App for violations of these Terms of Service</li>
        <li>Take appropriate legal action against anyone who, in our sole discretion, violates the law or these Terms of Service</li>
        <li>Remove from the App or otherwise disable all files and content that are excessive in size or are in any way burdensome to our systems</li>
        <li>Otherwise manage the App in a manner designed to protect our rights and property and to facilitate the proper functioning of the App</li>
      </ul>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Modifications and Interruptions</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        We reserve the right to change, modify, or remove the contents of the App at any time or for any reason at our sole discretion without notice. However, we have no obligation to update any information on our App. We also reserve the right to modify or discontinue all or part of the App without notice at any time.
      </p>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        We will not be liable to you or any third party for any modification, price change, suspension, or discontinuance of the App.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Governing Law</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        These Terms of Service and your use of the App are governed by and construed in accordance with the laws applicable to agreements made and to be entirely performed within the jurisdiction in which FAST30™ operates, without regard to its conflict of law principles.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Termination</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        These Terms of Service shall remain in full force and effect while you use the App. WITHOUT LIMITING ANY OTHER PROVISION OF THESE TERMS OF SERVICE, WE RESERVE THE RIGHT TO, IN OUR SOLE DISCRETION AND WITHOUT NOTICE OR LIABILITY, DENY ACCESS TO AND USE OF THE APP TO ANY PERSON FOR ANY REASON OR FOR NO REASON.
      </p>
    </Card>

    <Card className="p-6 mb-6">
      <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Contact Us</h2>
      <p className="text-[#A0A0A0] mb-4 leading-relaxed">
        In order to resolve a complaint regarding the App or to receive further information regarding use of the App, please contact us at: hello@fast30apps.com
      </p>
    </Card>
  </>
);