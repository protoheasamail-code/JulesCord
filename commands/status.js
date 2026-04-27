const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({ content: "I couldn't find my AGENTS.md file. Am I... losing my memory?" });
                return;
            }

            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');
            let contentToSend = `**Current Status of JulesCord:**\n\n\`\`\`markdown\n${fileContent}\n\`\`\``;

            // Discord message length limit is 2000, keep it well under
            if (contentToSend.length > 1800) {
                contentToSend = contentToSend.substring(0, 1800) + '\n...[TRUNCATED]\n```';
            }

            await interaction.editReply({ content: contentToSend });
        } catch (error) {
            console.error(sanitizeError(error.stack || error));
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};