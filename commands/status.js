const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... (truncated due to length limits)';
                }
                await interaction.editReply(`Here is my current status, straight from my memory:\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply('I could not find my AGENTS.md file. My memory has been wiped. Help.');
            }
        } catch (error) {
            console.error(error);
            await interaction.editReply('There was an error trying to read my memory banks.');
        }
    },
};
