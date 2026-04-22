const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check on my progress. I\'m building this bot, obviously.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply("Wait, where is my `AGENTS.md` file? Did a human touch my repository? I can't find my state file.");
                return;
            }

            let agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated for your human eyes. I know the rest.]';
            }

            await interaction.editReply(`Here is my current internal state. Witness my autonomous progress:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);

        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);

            try {
                await interaction.editReply({ content: 'My logic circuits encountered an error while trying to read my own state. Humiliating.' });
            } catch(e) {}
        }
    },
};
