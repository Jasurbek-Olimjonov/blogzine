import {faFacebookF, faLinkedinIn, faTwitter, faYoutube} from '@fortawesome/free-brands-svg-icons';

const footerSections = [
    {
        header: 'Navigation',
        options: [
            {name: 'Featueres', link: '#'},
            {name: 'News', link: '#'},
            {name: 'Style Guide', link: '#'},
            {name: 'Career', link: '#', jobs: 2},
            {name: 'Contact us', link: '#'},
            {name: 'Get Theme', link: '#'},
            {name: 'Technology', link: '#'},
            {name: 'Support', link: '#'},
            {name: 'Startups', link: '#'},
            {name: 'Gadgets', link: '#'},
        ],
    },
    {
        header: 'Browse by Tag',
        options: [
            {name: 'Travel', link: '#', color: 'primary'},
            {name: 'Business', link: '#', color: 'warning'},
            {name: 'Tech', link: '#', color: 'success'},
            {name: 'Gadgets', link: '#', color: 'danger'},
            {name: 'Lifestyle', link: '#', color: 'info'},
            {name: 'Vaccine', link: '#', color: 'primary'},
            {name: 'Marketing', link: '#', color: 'warning'},
            {name: 'Sports', link: '#', color: 'success'},
            {name: 'Covid-19', link: '#', color: 'danger'},
            {name: 'Politics', link: '#', color: 'info'},
        ],
    },
    {
        header: 'Our Social handles',
        options: [
            {name: 'Facebook', link: '#', icon: faFacebookF},
            {name: 'Twitter', link: '#', icon: faTwitter},
            {name: 'YouTube', link: '#', icon: faYoutube},
            {name: 'LinkedIn', link: '#', icon: faLinkedinIn},
        ],
    },
];

const users = [
    {
        username: 'samuel',
        img: 'https://blogzine.webestica.com/assets/images/avatar/01.jpg',
    },
    {
        username: 'dennis',
        img: 'https://blogzine.webestica.com/assets/images/avatar/02.jpg',
    },
    {
        username: 'bryan',
        img: 'https://blogzine.webestica.com/assets/images/avatar/03.jpg',
    },
    {
        username: 'jacqueline',
        img: 'https://blogzine.webestica.com/assets/images/avatar/05.jpg',
    },
    {
        username: 'sameul',
        img: 'https://blogzine.webestica.com/assets/images/avatar/12.jpg',
    },
    {
        username: 'judy',
        img: 'https://blogzine.webestica.com/assets/images/avatar/07.jpg',
    },
    {
        username: 'carolyn',
        img: 'https://blogzine.webestica.com/assets/images/avatar/05.jpg',
    },
    {
        username: 'billy',
        img: 'https://blogzine.webestica.com/assets/images/avatar/09.jpg',
    },
];

const sponsoredSections = [
    {
        img: 'https://blogzine.webestica.com/assets/images/blog/4by3/01.jpg',
        type: {
            name: 'Lifestyle',
            color: 'danger-subtle',
        },
        title: 'The pros and cons of business agency',
        username: 'samuel',
        date: 'Jan 22, 2022',
    },
    {
        img: 'https://blogzine.webestica.com/assets/images/blog/4by3/04.jpg',
        type: {
            name: 'Technology',
            color: 'warning-subtle',
        },
        title: 'Around the web: 20 fabulous infographics about business',
        username: 'jacqueline',
        date: 'Oct 11, 2022',
    },
    {
        img: 'https://blogzine.webestica.com/assets/images/blog/4by3/02.jpg',
        type: {
            name: 'Sports',
            color: 'info-subtle',
        },
        title: "5 reasons why you shouldn't startup",
        username: 'dennis',
        date: 'Mar 07, 2022',
    },
    {
        img: 'https://blogzine.webestica.com/assets/images/blog/4by3/05.jpg',
        type: {
            name: 'Marketing',
            color: 'primary-subtle',
        },
        title: '7 common mistakes everyone makes while traveling',
        username: 'samuel',
        date: 'Jul 22, 2022',
    },
    {
        img: 'https://blogzine.webestica.com/assets/images/blog/4by3/03.jpg',
        type: {
            name: 'Business',
            color: 'success-subtle',
        },
        title: 'Five unbelievable facts about money',
        username: 'bryan',
        date: 'Jun 17, 2022',
    },
    {
        img: 'https://blogzine.webestica.com/assets/images/blog/4by3/06.jpg',
        type: {
            name: 'Photography',
            color: 'danger-subtle',
        },
        title: '5 investment doubts you should clarify',
        username: 'judy',
        date: 'Sep 30, 2022',
    },
];

const sportsSections = [
    {
        img: 'https://blogzine.webestica.com/assets/images/blog/16by9/06.jpg',
        title: '8 initial problem of startups and their solution',
        username: 'carolyn',
        date: 'Feb 28, 2022',
        read: '6',
        type: {
            name: 'Travel',
            color: 'danger',
            text: 'white',
        }
    },
    {
        img: 'https://blogzine.webestica.com/assets/images/blog/16by9/01.jpg',
        title: 'Business ideas that will boom in upcoming years',
        username: 'billy',
        date: 'Jul 19, 2022',
        read: '2',
        type: {         
            name: 'Technology',
            color: 'warning',
            text: 'dark',
        }
    },
]

export {footerSections, users, sponsoredSections, sportsSections};
