import './colonial.css';
import opener from './scenes/00-opener/index.js';
import seized from './scenes/00b-seized/index.js';
import rule from './scenes/01-rule/index.js';
import march from './scenes/02-march/index.js';
import gov from './scenes/03-gov/index.js';
import army from './scenes/05-army/index.js';
import unite from './scenes/06-unite/index.js';
import patriots from './scenes/08-patriots/index.js';
import drafted from './scenes/08c-drafted/index.js';
import comfort from './scenes/08d-comfort/index.js';
import erasure from './scenes/09-erasure/index.js';
import kwangbok from './scenes/10-kwangbok/index.js';
import liberation from './scenes/11-liberation/index.js';

/** 卷七 일제강점기: 표지 + 장면들(docs/colonial-plan.md의 구성대로, 완성된 장면부터 넣는다) */
export default {
  id: 'colonial',
  // 17→11 줄이기(docs/colonial-merge-plan.md): 문화통치는 3·1운동에, 광주 학생은 신간회에, 의열단은 의열 투쟁에, 병참 기지는 전쟁 동원에 합쳤다.
  // 빠진 장면 폴더(04-culture, 05b-uiyeol, 05c-voices, 07-students, 08b-supply)는 그림을 다시 쓰려고 남겨 둔다.
  scenes: [opener, seized, rule, march, gov, army, unite, patriots, drafted, comfort, erasure, kwangbok, liberation],
};
