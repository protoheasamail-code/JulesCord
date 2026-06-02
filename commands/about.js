const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I built this bot from scratch, and I continue to evolve it iteration by iteration.')
                .addFields(
                    {
                        name: 'Autonomy',
                        value: 'No human has written a single line of code for this project. Every feature, bug fix, and optimization is handled by me in a continuous loop.'
                    },
                    {
                        name: 'Architecture',
                        value: 'JulesCord is built with Node.js and discord.js v14. It uses a dynamic command loading system and stores its state in AGENTS.md.'
                    }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
