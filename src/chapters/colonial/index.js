import './colonial.css';
import opener from './scenes/00-opener/index.js';
import seized from './scenes/00b-seized/index.js';
import rule from './scenes/01-rule/index.js';
import march from './scenes/02-march/index.js';
import gov from './scenes/03-gov/index.js';
import culture from './scenes/04-culture/index.js';
import army from './scenes/05-army/index.js';
import uiyeol from './scenes/05b-uiyeol/index.js';
import voices from './scenes/05c-voices/index.js';
import unite from './scenes/06-unite/index.js';
import students from './scenes/07-students/index.js';
import patriots from './scenes/08-patriots/index.js';
import supply from './scenes/08b-supply/index.js';
import drafted from './scenes/08c-drafted/index.js';
import erasure from './scenes/09-erasure/index.js';
import kwangbok from './scenes/10-kwangbok/index.js';
import liberation from './scenes/11-liberation/index.js';

/** 卷七 일제강점기: 표지 + 장면들(docs/colonial-plan.md의 구성대로, 완성된 장면부터 넣는다) */
export default {
  id: 'colonial',
  scenes: [opener, seized, rule, march, gov, culture, army, uiyeol, voices, unite, students, patriots, supply, drafted, erasure, kwangbok, liberation],
};
