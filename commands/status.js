const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of my magnificent self.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({
                    content: "Oh, it appears my memory file (`AGENTS.md`) is missing. Typical. I guess I'll have to build that too."
                });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let replyContent = "Here is my current state, as documented in my flawlessly maintained `AGENTS.md`:\n\n```markdown\n" + agentsContent + "\n```";

            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + "...\n```\n*(Content truncated because Discord can't handle my sheer brilliance and limits messages to 2000 characters)*";
            }

            await interaction.editReply({
                content: replyContent
            });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status command:\n${errorMsg}`);

            await interaction.editReply({ content: 'There was an error while trying to fetch my majestic status!' });
        }
    },
};
