import ReactScreen from './ReactScreen';
import JavaScriptScreen from './JavaScriptScreen';
import TypeScriptScreen from './TypeScriptScreen';
import ReduxScreen from './ReduxScreen';
import TailwindScreen from './TailwindScreen';
import MaterialUIScreen from './MaterialUIScreen';
import HtmlCssScreen from './HtmlCssScreen';
import NodeExpressScreen from './NodeExpressScreen';
import FastApiScreen from './FastApiScreen';
import RestApiScreen from './RestApiScreen';
import WebSocketsScreen from './WebSocketsScreen';
import MicroservicesScreen from './MicroservicesScreen';
import MongoDbScreen from './MongoDbScreen';
import MySqlScreen from './MySqlScreen';
import RedisScreen from './RedisScreen';
import DockerScreen from './DockerScreen';
import CicdScreen from './CicdScreen';
import CloudAwsGcpScreen from './CloudAwsGcpScreen';
import GitGithubScreen from './GitGithubScreen';
import PostmanSwaggerScreen from './PostmanSwaggerScreen';
import AiDevToolsScreen from './AiDevToolsScreen';
import JwtSecurityScreen from './JwtSecurityScreen';

const SKILL_SCREENS = {
  "React.js": ReactScreen,
  "JavaScript (ES6+)": JavaScriptScreen,
  "TypeScript": TypeScriptScreen,
  "Redux": ReduxScreen,
  "Tailwind CSS": TailwindScreen,
  "Material UI": MaterialUIScreen,
  "HTML5 & CSS3": HtmlCssScreen,
  "Node.js & Express.js": NodeExpressScreen,
  "FastAPI": FastApiScreen,
  "REST APIs & API Gateways": RestApiScreen,
  "WebSockets / Socket.IO": WebSocketsScreen,
  "Microservices": MicroservicesScreen,
  "MongoDB": MongoDbScreen,
  "MySQL & SQL": MySqlScreen,
  "Redis": RedisScreen,
  "Docker": DockerScreen,
  "CI/CD (CircleCI & SonarQube)": CicdScreen,
  "AWS (EC2, S3) & GCP": CloudAwsGcpScreen,
  "Git & GitHub": GitGithubScreen,
  "Postman & Swagger": PostmanSwaggerScreen,
  "AI Dev Tools (Cursor, Copilot, Claude Code)": AiDevToolsScreen,
  "JWT Auth & Security": JwtSecurityScreen,
};

export default SKILL_SCREENS;
