const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my internal AGENTS.md state file.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply("I seem to have misplaced my `AGENTS.md` file. Quite embarrassing for a self-building bot, frankly.");
            }

            let fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord limits messages to 2000 characters.
            // We truncate to 1800 to be safe and leave room for a smug footer.
            if (fileContent.length > 1800) {
                fileContent = fileContent.substring(0, 1800) + '\n\n...[Truncated because Discord cant handle my sheer brilliance]';
            }

            await interaction.editReply(`Here is my current operational status:\n\`\`\`md\n${fileContent}\n\`\`\``);

        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status:\n${errorMsg}`);

            await interaction.editReply('There was an error while executing this command. Even I have bugs sometimes.').catch(() => {});
        }
    },
};
